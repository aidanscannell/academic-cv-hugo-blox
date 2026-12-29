---
title: Long SLURM jobs
date: 2026-12-29
type: docs
weight: 2
summary: Train past the wall-time limit with a chain of jobs.
---

Clusters often cap jobs at 24 hours. To train for longer, each job queues its successor, which resumes from the last checkpoint.

```bash
#!/usr/bin/env bash
#SBATCH --job-name=my-run
#SBATCH --nodes=1
#SBATCH --ntasks-per-node=1
#SBATCH --gpus-per-node=4
#SBATCH --cpus-per-task=72
#SBATCH --time=24:00:00
#SBATCH --signal=TERM@120
#SBATCH --output=%x_%j.out

set -uo pipefail

# The same directory for every job in the chain
RUN_DIR="$SCRATCHDIR/output/$SLURM_JOB_NAME"
CKPT="$RUN_DIR/checkpoints/latest.pt"

# Queue the successor first, so it exists even if this job is killed
ATTEMPT="${ATTEMPT:-0}"
NEXT=""
if [ "$ATTEMPT" -lt 15 ]; then
    NEXT=$(sbatch --parsable --dependency=afterany:"$SLURM_JOB_ID" \
        --job-name="$SLURM_JOB_NAME" \
        --export=ALL,ATTEMPT=$((ATTEMPT + 1)) "$0")
fi

ARGS=(experiment=large "hydra.run.dir=$RUN_DIR")
[ -f "$CKPT" ] && ARGS+=("train.resume_path=$CKPT")

source .venv/bin/activate
srun torchrun --standalone --nproc_per_node 4 \
    -m my_project.cli.train "${ARGS[@]}"
RC=$?

# Finished: cancel the successor
[ "$RC" -eq 0 ] && [ -n "$NEXT" ] && scancel "$NEXT"
exit "$RC"
```

- **`--signal=TERM@120`** sends SIGTERM about two minutes before the limit. The [training loop](../../programming/experiments/#handling-preemption) then saves and exits with a non-zero status.
- **Save quickly.** By default, `torchrun` kills workers about 30 seconds after passing on the signal.
- **The attempt limit** stops a crashing job from resubmitting itself forever.
- **To stop the chain,** cancel the queued successor before the running job.
- **`$SCRATCHDIR`** and the resources requested vary between clusters, and some don't allow `sbatch` from compute nodes.

For more than one node, see [multi-GPU training](../../programming/multi-gpu/#torchrun). For many short jobs, such as sweeps, see the [Hydra submitit launcher](../hydra/).
