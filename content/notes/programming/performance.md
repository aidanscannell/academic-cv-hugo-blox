---
title: Faster training and inference
date: 2026-12-29
type: docs
weight: 4
summary: Mixed precision, torch.compile, activation checkpointing and CUDA graphs.
---

| Technique | Helps | Cost |
|---|---|---|
| bf16 autocast | speed and memory | very little |
| `torch.compile` | speed | slow first steps |
| Activation checkpointing | memory | extra compute |
| CUDA graphs | latency of small, repeated steps | fixed shapes, more memory |

Measure before and after each change. GPU work is asynchronous, so call `torch.cuda.synchronize()` before reading the clock, and skip the first steps.

## Mixed precision

```python
torch.set_float32_matmul_precision("high")
optimizer = torch.optim.AdamW(model.parameters(), lr=lr, fused=True)

with torch.autocast("cuda", dtype=torch.bfloat16):
    loss = loss_fn(model(batch))
loss.backward()  # outside autocast
```

bf16 doesn't need a `GradScaler`; fp16 does. On recent GPUs, [torchao](https://github.com/pytorch/ao) can also train linear layers in float8.

## torch.compile

```python
import torch._dynamo

torch._dynamo.config.optimize_ddp = False

base = model.to(device)
model = torch.compile(base)
model = DDP(model, device_ids=[local_rank])
```

- **Compile, then wrap in DDP.** I turn off `optimize_ddp`, which splits the graph at DDP's communication buckets.
- **Keep a reference to `base`** for saving. The compiled model's keys start with `_orig_mod.`.
- **Keep shapes fixed.** A new shape can trigger a recompile. After too many, PyTorch falls back to eager; raise `torch._dynamo.config.recompile_limit` if you have a few legitimate variants, such as training and evaluation.
- **Fill caches before the first step**, such as rotary position embeddings, rather than inside `forward`.

To see why something is slow:

```sh
TORCH_LOGS="recompiles,graph_breaks" python -m my_project.cli.train
```

## Activation checkpointing

This stores only each block's input and recomputes the rest in the backward pass. It is unrelated to saving model checkpoints.

```python
from torch.utils.checkpoint import checkpoint


def forward(self, x):
    for block in self.blocks:
        if self.grad_checkpoint and self.training:
            x = checkpoint(block, x, use_reentrant=False)
        else:
            x = block(x)
    return x
```

- **Turn it off if the model fits without it.** The recomputation costs a lot of speed.
- **If memory is tight,** compare it with a smaller batch and more [gradient accumulation](../multi-gpu/#gradient-accumulation).
- **Avoid side effects inside a block**, such as updating a KV cache, because its forward pass runs twice.

## CUDA graphs

A CUDA graph records a sequence of GPU operations once, then replays it with a single launch. This removes most of the CPU overhead, which matters when each step is short, as in autoregressive inference.

```python
model = torch.compile(model.eval(), mode="reduce-overhead")

with torch.no_grad():
    for _ in range(num_steps):
        torch.compiler.cudagraph_mark_step_begin()
        x = model(x).clone()  # the next replay overwrites the output
```

- **Shapes must be fixed.** For a KV cache, preallocate the full window and mask the unused part.
- **Update the cache outside the compiled forward.** Mutating inputs can stop the graph from being used.
- **Clone any output you keep**, because replays reuse the same memory.
- **Warm up first.** The first few steps compile and record.

For training I use the default compile mode, since large steps spend little time on CPU overhead.
