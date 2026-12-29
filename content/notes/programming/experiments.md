---
title: Running experiments
date: 2026-12-29
type: docs
weight: 2
summary: Hydra configs, multi-GPU training, W&B and resumable checkpoints.
---

- [Hydra](https://hydra.cc/) configures runs, with dataclasses as the schema.
- `torchrun` launches multi-GPU training.
- [Weights & Biases](https://wandb.ai/site) tracks runs.
- Every run can be stopped and resumed.

## Configs

Dataclasses define every option, so a misspelt key or wrong type fails at startup.

```python
from dataclasses import dataclass, field

import hydra
from hydra.core.config_store import ConfigStore


@dataclass
class TrainConfig:
    batch_size: int = 40
    grad_accum_steps: int = 2
    lr: float = 4e-4
    resume_path: str | None = None


@dataclass
class ExperimentConfig:
    seed: int = 42
    train: TrainConfig = field(default_factory=TrainConfig)


ConfigStore.instance().store(name="train_schema", node=ExperimentConfig)


@hydra.main(version_base="1.3", config_path="../../configs", config_name="train")
def main(cfg: ExperimentConfig) -> None:
    ...


if __name__ == "__main__":
    main()
```

`configs/train.yaml` holds the defaults:

```yaml
defaults:
  - train_schema
  - _self_
  - experiment: null   # last, so an experiment overrides the defaults
```

Each file in `configs/experiment/` is the full recipe for one result, e.g. `large.yaml`. The `@package` comment must be the first line:

```yaml
# @package _global_
train:
  batch_size: 20
  grad_accum_steps: 4
```

## Launching

```sh
# print the resolved config without running
uv run python -m my_project.cli.train experiment=large --cfg job --resolve

# train on 4 GPUs, overriding one value
uv run torchrun --standalone --nproc_per_node 4 -m my_project.cli.train \
    experiment=large train.lr=1e-4
```

When the GPU count changes, I adjust `grad_accum_steps` to keep the [effective batch size](../multi-gpu/#gradient-accumulation) fixed.

## Checkpoints

- **Save everything needed to resume:** model, optimiser, scheduler, step and resolved config.
- **Write to a temporary file, then rename it.** A job killed mid-save can't corrupt the last good checkpoint.
- **Load the model config from the checkpoint** when evaluating, rather than retyping it.
- **Derive the W&B run id from the output directory** and set `resume="allow"`, so a resumed job continues the same run.

## Handling preemption

Schedulers can send a signal before killing a job. The handler only sets a flag; the training loop saves at the next step.

```python
import signal

stop = False


def request_stop(signum, frame):
    global stop
    stop = True


signal.signal(signal.SIGTERM, request_stop)

for batch in loader:
    train_step(batch)
    if any_rank(stop, device):  # all-reduce, so every GPU stops on the same step
        save_checkpoint("latest.pt")
        raise SystemExit(1)  # non-zero: not finished
```

[`any_rank`](../multi-gpu/#ddp) is a small all-reduce; `train_step` and `save_checkpoint` stand in for your own code. See [long SLURM jobs](../../hpc-cluster/slurm/) for the job script that resumes the run.
