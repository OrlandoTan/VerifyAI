# Architecture (proposed)

Status: **proposed**. Nothing is built, and any layer can change once the playground tests it.

```
image (+ optional source data)
   -> L1 models       one interface to every model
   -> L2 claims       model output becomes typed, comparable claims
   -> L3 verify       agree / disagree / unique / unverifiable, per claim
   -> L4 confidence   verdicts become a calibrated signal
   -> L5 present      accessible, screen-reader-first output
```

| Layer | Package | Job |
| --- | --- | --- |
| L1 | `verifyai.models` | Call any model (API or local) through one interface; cache; log cost |
| L2 | `verifyai.claims` | Turn each model's output into claims that can be compared |
| L3 | `verifyai.verify` | Decide, claim by claim, whether the models agree |
| L4 | `verifyai.confidence` | Turn verdicts into a signal that has been checked against outcomes |
| L5 | `verifyai.present` | Say it in an order and form a screen-reader user can use |

Design rule: the verifier compares claims, not paragraphs. How L3 decides agreement is an open
question, tracked in `playground/hypotheses/`.
