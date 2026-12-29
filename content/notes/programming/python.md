---
title: Python project setup
date: 2026-12-29
type: docs
weight: 1
summary: uv, pyproject.toml, ruff and pytest.
aliases:
  - /notes/hpc-cluster/env/
---

- [uv](https://docs.astral.sh/uv/) manages Python versions, environments and dependencies.
- Everything is configured in `pyproject.toml`.
- [ruff](https://docs.astral.sh/ruff/) lints and formats; [pytest](https://docs.pytest.org/) runs the tests.

## Layout

```text
my-project/
├── pyproject.toml
├── uv.lock            # exact versions, committed
├── .python-version    # e.g. 3.11, committed
├── configs/           # Hydra YAML
├── my_project/        # the package
│   ├── cli/           # entry points: train, evaluate
│   ├── config/        # config dataclasses
│   ├── data/
│   ├── model/
│   └── train/
├── scripts/           # one-off jobs, e.g. dataset preparation
└── tests/
```

## pyproject.toml

PyTorch needs a different build for each CUDA version. I make each one an extra and tell uv that they conflict, so one lockfile covers my laptop and the cluster.

```toml
[project]
name = "my-project"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = ["hydra-core>=1.3.2", "wandb>=0.21.3"]

[project.optional-dependencies]
cpu = ["torch>=2.10.0"]
cu130 = ["torch>=2.10.0"]
dev = ["pytest>=8.4.2", "ruff>=0.12.12"]

[project.scripts]
my-train = "my_project.cli.train:main"

[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"

[tool.uv]
conflicts = [[{ extra = "cpu" }, { extra = "cu130" }]]

[tool.uv.sources]
torch = [
  { index = "pytorch-cpu", extra = "cpu" },
  { index = "pytorch-cu130", extra = "cu130" },
]

[[tool.uv.index]]
name = "pytorch-cpu"
url = "https://download.pytorch.org/whl/cpu"
explicit = true

[[tool.uv.index]]
name = "pytorch-cu130"
url = "https://download.pytorch.org/whl/cu130"
explicit = true

[tool.ruff.lint]
select = ["E", "F", "I", "UP", "B"]
ignore = ["E501"]
```

`explicit = true` means only the packages listed under `tool.uv.sources` come from that index.

## Commands

```sh
uv sync --extra cpu --extra dev      # laptop
uv sync --extra cu130 --extra dev    # NVIDIA GPU
uv add einops                        # add a dependency and update the lockfile

uv run ruff check --fix .
uv run ruff format .
uv run pytest
```
