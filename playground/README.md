# Playground

Where ideas are tested before they are built. Nothing here is product code.

## The loop

1. **Hypothesis.** Copy `TEMPLATE_hypothesis.md` to `hypotheses/H00N-short-name.md`. State what you
   expect and, before running anything, what result would prove you wrong.
2. **Experiment.** Make a notebook in `notebooks/` named `exp00N_short_name.ipynb`. End it with a
   `record_run(...)` call.
3. **Record.** `record_run` saves a JSON file in `results/` with the scores, library versions and git
   commit. Notebook outputs are stripped from git, so these files are the permanent record.
4. **Conclusion.** Back in the hypothesis file, set the status (supported, refuted or inconclusive),
   link the result file, and write two or three lines on what changes in the design.

## Rules

- Write the "what would prove me wrong" line **before** you run. It stops the result from being
  explained away afterwards.
- Do not edit a result file. Run again instead; every run gets its own file.
- A notebook that grows past one idea becomes two experiments.
- Keep API keys in `.env`, never in a notebook.

## Naming

| Thing | Pattern | Example |
| --- | --- | --- |
| Hypothesis | `H###-short-name.md` | `H001-embeddings-miss-factual-changes.md` |
| Experiment | `exp###_short_name.ipynb` | `exp001_embedding_similarity.ipynb` |
| Result | `exp###_short_name_<UTC timestamp>.json` | `exp001_embedding_similarity_20261018T051200Z.json` |

## Index

| Hypothesis | Experiment | Status |
| --- | --- | --- |
| H001 Embeddings miss factual changes | exp001, exp002 | Supported on 33 template pairs |
| H002 NLI catches what cosine misses | exp002 | Partly refuted: caught numbers too, but false alarms |
| H003 Chart errors and which checks catch them | exp003 | Draft, falsifiers not written |
