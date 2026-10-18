# H001: sentence embeddings score a changed fact as near-identical

**Status:** Supported (small synthetic data)
**Confidence before testing:** Likely

## Hypothesis
A sentence-embedding model (all-MiniLM-L6-v2) gives almost the same similarity to two sentences
that differ by one number, year or count as it gives to a true paraphrase, and a high score for
a negated sentence. Cosine similarity therefore cannot decide whether two models agree on a
chart claim.

## Why we think this
- These models are trained to place sentences about the same topic close together, so a changed
  digit in an otherwise identical sentence should move the vector very little. This is reasoning
  from how the models work, not a measurement.
- A 2025 study (arXiv 2509.09714) reports high similarity for negated and antonym sentences. It
  measured several similarity methods, not necessarily this model, and its figures have not been
  re-checked.
- The chart errors seen in the informal three-chatbot test (73% vs 74%, 2025 vs 2026, seven vs
  eight lines) are all this kind of small change.

## Prediction
The value, year and count pairs score close to the paraphrase pair, and the negation pair scores
high. No threshold separates the paraphrase from the wrong-fact pairs.

## What would prove this wrong
Any threshold that scores the paraphrase pair above all of the wrong-fact pairs. In exp001 that
means the paraphrase pair scoring clearly above the value, count and negation pairs. With only
four pairs this is a first look; the full test is the 30-pair protocol in the research report.

## Experiments
- [exp001](notebooks/exp001_embedding_similarity.ipynb): four sentence pairs, one model.
- [exp002](notebooks/exp002_nli_vs_cosine.ipynb): 33 labelled pairs; its cosine half is the larger test of this hypothesis.

## Result
Run files: `playground/results/exp001_embedding_similarity_20261018T092407Z.json` and
`playground/results/exp002_nli_vs_cosine_20261018T092437Z.json`.

- exp001 (cosine): 68% vs 67% scored 0.9776, seven vs eight lines 0.8874, negation 0.7890, and the
  paraphrase 0.8540. The paraphrase scored below both number pairs and above only the negation pair.
- exp002 (cosine, 33 pairs): AUROC for same-fact vs different-fact is 0.299. Below 0.5 means the
  scores run backwards: changed-fact pairs tend to score higher than true paraphrases. Mean cosine
  was 0.960 for value changes and 0.845 for paraphrases.

## Conclusion
Proposed, edit to your own words. Cosine similarity cannot be the agreement check: it rewards
sentences that share wording, so a one-digit change looks more alike than a real paraphrase.
Keep embeddings for pairing claims between models only.

Limits: 33 pairs written by us, with changed facts built as minimal edits of the original, which is
the easiest case for cosine to fail. Real model outputs have not been tested.
