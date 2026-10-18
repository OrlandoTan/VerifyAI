# VerifyAI

A multi-model verification assistant for blind and low-vision (BLV) users. It compares what several
AI models say about the same image, finds where they agree, disagree or are unsure, and presents
that in a way a screen-reader user can act on. Charts and graphs come first; photos and other
image types come later.

Part of the Monash Assistive Tech Team (MATT) student projects.

## Status

Skeleton only. The architecture below is **proposed**, and nothing in `src/` is implemented yet.
Design choices are tested in the playground before they are built.

## Quick start

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -e ".[lab,dev]"
nbstripout --install        # keeps notebook outputs out of git (see docs/decisions/0001)
pytest                      # should pass
```

Open `playground/notebooks/exp001_embedding_similarity.ipynb` and run all cells. The run is
saved to `playground/results/` as a JSON file.

## Layout

```
src/verifyai/
  lab/          playground helpers: run recorder, AUROC metric, labelled sentence pairs
  models/       L1  one interface to every model (APIs and local)
  claims/       L2  turn model output into comparable, typed claims
  verify/       L3  decide agree / disagree / unique / unverifiable per claim
  confidence/   L4  turn verdicts into a confidence signal
  present/      L5  accessible, screen-reader-first output
playground/     hypotheses, experiments and recorded results (start here)
docs/           architecture notes and decision records
tests/          unit tests
```

## How we work

1. Write a **hypothesis** with a way to prove it wrong (`playground/hypotheses/`).
2. Run an **experiment** in a notebook. The run is recorded automatically.
3. Write the **conclusion** in the hypothesis file, linking the result file.
4. Only then build the idea into `src/`.

See `playground/README.md` for the details.
