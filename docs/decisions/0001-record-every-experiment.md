# 0001: Record every experiment run as a JSON file

Status: accepted (proposed by Orlando; open to team comment)

## Context
Findings about which verification method works will drive the design, and the team has
limited time. Notebook outputs get lost, overwritten or never committed, and committing them
makes git diffs unreadable.

## Decision
- Every experiment ends with `record_run(...)`, which writes a new JSON file to
  `playground/results/` with the scores, library versions and git commit.
- Notebook outputs are stripped from git with `nbstripout`.
- Result files are never edited. A new run makes a new file.

## Consequences
- Results survive restarts and can be compared across runs and machines.
- Git history shows what changed in code and what changed in results, separately.
- Reading a result needs the JSON file, not a rerun of the notebook.
