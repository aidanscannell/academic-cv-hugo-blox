---
title: Sweeps with Hydra and submitit
date: 2019-05-05
lastmod: 2026-12-29
type: docs
weight: 3
summary: Submit SLURM sweeps from the command line, without sbatch scripts.
---

Hydra's [submitit launcher](https://hydra.cc/docs/plugins/submitit_launcher/) submits one SLURM job per configuration.

```sh
uv add hydra-submitit-launcher
```

Put the resources in `configs/hydra/launcher/gpu_2h.yaml`:

```yaml
defaults:
  - submitit_slurm

timeout_min: 120
nodes: 1
tasks_per_node: 1
cpus_per_task: 8
mem_gb: 50
gres: gpu:1
array_parallelism: 16   # most jobs running at once
```

Select it in `configs/train.yaml`:

```yaml
defaults:
  - train_schema
  - _self_
  - experiment: null
  - override hydra/launcher: gpu_2h
```

Pass `-m` (multirun) to submit. Without it, Hydra runs locally.

```sh
# one job per seed
python -m my_project.cli.train -m seed=1,2,3,4,5

# every combination: 2 x 2 = 4 jobs
python -m my_project.cli.train -m train.lr=1e-3,1e-4 train.batch_size=64,128
```
