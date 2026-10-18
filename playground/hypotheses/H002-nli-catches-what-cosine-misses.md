# H002: an NLI model separates same-fact from different-fact pairs better than cosine, except on numbers

**Status:** Partly refuted (one falsifier met, and a failure we did not predict)
**Confidence before testing:** Likely for negation, direction and region. Guessing for numbers, years and counts.

## Hypothesis
An NLI cross-encoder reads both sentences together, so it separates paraphrases from wrong-fact
pairs better than embedding cosine does. It should catch negation, reversed direction and wrong
region. It is expected to stay weak on changed numbers, years and counts, because its training
data barely contained them.

## Why we think this
- NLI models are trained to label a sentence pair as entailment, contradiction or neutral, which
  is close to the question the verifier has to answer. This is reasoning, not a measurement.
- Reading both sentences in one pass lets the model compare them token by token, which a
  vector-per-sentence model cannot do. Whether that helps with digits is not known.
- The training data (SNLI, MultiNLI) is short everyday sentences, so chart language and
  arithmetic are outside what it was trained on. Also reasoning, not measured.

## Prediction
- AUROC for separating same from diff pairs is higher for NLI than for cosine.
- Contradiction is flagged for most negation, direction and region pairs.
- Contradiction is flagged for fewer than half of the value, year, count and crossing pairs.

## What would prove this wrong
Any of these, written before running:
- NLI AUROC is not at least 0.10 above cosine AUROC.
- NLI flags contradiction on at least half of the numeric pairs (value, year, count, crossing).
  That would be a surprise and would make NLI a stronger tier than planned.
- NLI flags contradiction on fewer than half of the negation pairs. That would mean it cannot
  serve as the text-claim tier either.

## Experiments
- [exp002](notebooks/exp002_nli_vs_cosine.ipynb): 33 labelled pairs, one embedding model and one NLI model, scored side by side.

## Result
Run file: `playground/results/exp002_nli_vs_cosine_20261018T092437Z.json`. Flag means contradiction
probability of at least 0.5 in either direction.

- AUROC: cosine 0.299, NLI agree_score 0.984. The gap is 0.685, so the first falsifier did not fire.
- Different-fact pairs flagged: 100% in every category (value, year, count, crossing, direction,
  region, negation). That meets the second falsifier: NLI flagged at least half of the numeric pairs.
- False alarms: 1 of 8 paraphrases flagged ("vertical axis runs from 0% to 100%" vs "y-axis spans 0
  to 100 percent", contradiction 0.992). 2 of 3 unrelated pairs flagged (0.972 and 0.851).
- One paraphrase ("BMR ... from 0% to 70%" vs "covering the bottom 70% of the bar") got an
  agree_score of 0.025 with contradiction 0.005, so it was read as neutral, not as agreement.

## Conclusion
Proposed, edit to your own words. Our prediction that NLI would be weak on numbers was wrong on
these pairs: it caught every changed number, year and count. It is a much better agreement check
than cosine. It is not trustworthy alone: it fires on some correct paraphrases involving units and
spatial wording, and it calls unrelated sentences contradictions, which is a known quirk of its
training data. Use it as a flagging tier whose output a person or a later tier reviews, not as a
verdict.

Limits: 33 template pairs, a single NLI model, and numeric pairs that differ by one token, which
may be easier than real chart descriptions. Not yet tested on sentences produced by actual models.
