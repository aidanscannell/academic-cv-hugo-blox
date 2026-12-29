---
title: Cluster basics
date: 2026-12-29
type: docs
weight: 1
summary: SSH, copying files, debugging on a GPU and Jupyter.
aliases:
  - /notes/hpc-cluster/hpc_cluster_login/
  - /notes/hpc-cluster/debugging_on_cluster/
  - /notes/hpc-cluster/jupyter_notebooks_on_cluster/
---

Replace names in capitals with your own. Partition and account flags vary between clusters.

## SSH

Add the cluster to `~/.ssh/config`:

```text
Host CLUSTER
  HostName HOSTNAME
  User USERNAME
  IdentityFile ~/.ssh/PRIVATE_KEY
```

Then log in with `ssh CLUSTER`.

## Copy files

```sh
rsync -avz CLUSTER:PATH/TO/RESULTS/ ./results/
```

## Debug on a GPU

Start a short interactive job:

```sh
srun --gpus=1 --mem=32G --time=0:30:00 --pty bash
```

Check that PyTorch sees the GPU, then run under the debugger, which stops at the first uncaught error:

```sh
python -c "import torch; print(torch.cuda.is_available())"
python -m pdb -c continue -m my_project.cli.train
```

In `pdb`, `u` and `d` move up and down the stack.

## Monitor jobs

```sh
squeue --me          # my jobs
scancel JOB_ID       # cancel one
nvidia-smi           # GPU use, from the compute node
```

## Jupyter

On the compute node, inside an interactive job:

```sh
jupyter lab --no-browser --port=8888
```

On your laptop, tunnel through the login node, then open [localhost:8888](http://localhost:8888):

```sh
ssh -N -J CLUSTER -L 8888:localhost:8888 USERNAME@NODE
```

This needs a cluster that allows SSH to nodes where you have a running job.
