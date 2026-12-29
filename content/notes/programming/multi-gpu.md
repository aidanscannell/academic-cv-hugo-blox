---
title: Multi-GPU training
date: 2026-12-29
type: docs
weight: 3
summary: torchrun, DDP and gradient accumulation.
---

- **DDP** (`DistributedDataParallel`) runs one process per GPU. Each has a full copy of the model and its own data, and gradients are averaged in the backward pass.
- **torchrun** starts those processes and tells each one its rank.
- **Gradient accumulation** gives a larger effective batch without using more memory.

## torchrun

```sh
# one node, 4 GPUs
uv run torchrun --standalone --nproc_per_node 4 -m my_project.cli.train
```

It sets these environment variables in each process:

| Variable | Meaning |
|---|---|
| `RANK` | process index across all nodes |
| `LOCAL_RANK` | process index on this node, i.e. which GPU to use |
| `WORLD_SIZE` | total number of processes |

For several nodes on SLURM, start one `torchrun` per node (`--ntasks-per-node=1`) and have them all meet at the first:

```bash
MASTER_ADDR=$(scontrol show hostnames "$SLURM_JOB_NODELIST" | head -n1)
MASTER_PORT=$((20000 + SLURM_JOB_ID % 20000))   # avoids clashes between jobs

srun torchrun \
    --nnodes "$SLURM_NNODES" \
    --nproc_per_node 4 \
    --rdzv_id "$SLURM_JOB_ID" \
    --rdzv_backend c10d \
    --rdzv_endpoint "$MASTER_ADDR:$MASTER_PORT" \
    -m my_project.cli.train
```

## DDP

```python
import os
from contextlib import nullcontext

import torch
import torch.distributed as dist
from torch.nn.parallel import DistributedDataParallel as DDP
from torch.utils.data import DataLoader, DistributedSampler


def train(model, dataset, loss_fn, *, epochs, batch_size, accum, lr, seed=42):
    local_rank = int(os.environ["LOCAL_RANK"])
    device = torch.device("cuda", local_rank)
    torch.cuda.set_device(device)
    dist.init_process_group("nccl")
    torch.manual_seed(seed + dist.get_rank())  # different noise on each rank

    model = DDP(model.to(device), device_ids=[local_rank])
    optimizer = torch.optim.AdamW(model.parameters(), lr=lr)
    sampler = DistributedSampler(dataset, shuffle=True, drop_last=True, seed=seed)
    loader = DataLoader(dataset, batch_size, sampler=sampler, drop_last=True)
    usable = len(loader) // accum * accum  # drop an incomplete final group

    for epoch in range(epochs):
        sampler.set_epoch(epoch)  # otherwise every epoch has the same order
        for i, batch in enumerate(loader):
            if i == usable:
                break
            last = (i + 1) % accum == 0
            # only synchronise gradients on the last micro-batch
            with nullcontext() if last else model.no_sync():
                loss = loss_fn(model(batch.to(device)))
                (loss / accum).backward()
            if last:
                torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
                optimizer.step()
                optimizer.zero_grad(set_to_none=True)

    dist.destroy_process_group()
```

- **Log and save on rank 0 only.** Save `model.module.state_dict()`, so the keys don't start with `module.`.
- **Collectives must run on every rank, in the same order.** An `all_reduce` or `barrier` inside `if rank == 0` hangs the job.
- **Average metrics across ranks** before logging, or you only see rank 0's share of the data.

To act on something that only one rank knows, such as a [preemption signal](../experiments/#handling-preemption), reduce a flag:

```python
def any_rank(flag: bool, device) -> bool:
    x = torch.tensor(float(flag), device=device)
    dist.all_reduce(x, op=dist.ReduceOp.MAX)
    return bool(x.item())
```

## Gradient accumulation

`batch_size` is per GPU and sets memory use. The optimiser sees the effective batch:

```text
effective batch = batch_size x accum x GPUs
```

For example, 40 x 2 x 3 = 240. On 6 GPUs, `accum = 1` gives the same batch.

- **Divide the loss by `accum`**, so gradients are averaged rather than summed.
- **Clip, step the scheduler and count steps once per optimiser step**, not per micro-batch.
- **BatchNorm still sees the small batch.** LayerNorm and RMSNorm are unaffected.
