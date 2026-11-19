# H003: most chart-reading errors are in numbers and structure, which deterministic checks can catch

**Status:** Draft (falsifiers proposed by Claude, not yet adopted; freeze before the first real run)
**Confidence before testing:** Guessing

## Hypothesis
Proposed by Claude, edit freely. When AI models describe a chart in a fixed JSON format, most of
their errors are in numeric and structured fields (values, signs, years, counts, which axis a
series uses), so a number comparison plus consistency rules catches most of them. The errors they
miss are the ones every model makes in the same way.

## Why we think this
- The informal three-chatbot test had only numeric errors (73% vs 74%, 2025 vs 2026, seven vs
  eight lines). That is three examples, not a measurement.
- A model comparison cannot catch a mistake that all models share. This is reasoning, not tested.

## Measures (used by the falsifiers below)
- **Normalised error:** absolute difference from the truth, divided by the plotted axis range.
  Use the axis the series is plotted on.
- **Relative error:** absolute difference from the truth, divided by the true value. Matters for
  small values, where normalised error hides mistakes.
- **Series swap:** a reported value is closer to another series' true value at that x than to the
  asked series' true value.
- **Shared error:** the same item is wrong for every model.
- **One error:** one wrong or missing item, for one model, on one chart.

## Prediction
Per-chart predictions are below. Set-level: the structured-field errors outnumber the free-text
ones, and a large share of errors are shared across models.

## What would prove this wrong
Proposed by Claude. All numbers are guesses. Tune them with a pilot (one chart, one model), then
commit this file before the real run. Changing a number after seeing results voids the test.

Set level:
1. The JSON-first design is the wrong bet if more than half of all errors are in free-text claims
   instead of structured fields.
2. Model-vs-model comparison adds little if more than half of all errors are shared errors.
3. NLI on free text is unnecessary only if no free-text claim in any run is wrong in a way the
   structured fields do not already expose. Five charts cannot prove absence, so treat a clean
   result as "not supported by this data", not as proof.

## Data
`data/charts/`, five charts. Truth is in each folder's `truth.csv`.

### Per-chart notes (your original wording; Claude's proposals are marked)

**c01 stacked bar, positive and negative.**
Why: stacked bar chart with both positive and negative y axis. Thin and hard to read in some
categories. No defined point.
Prediction: hard estimate and rough output because of the lack of detailed and precise points in
the chart.
Proposed falsifier: for every model, relative error on the small cities' segments (Adelaide,
Hobart, Darwin, Canberra) is less than twice the relative error on Sydney and Melbourne's
segments. Record sign errors too (six internal-migration values are negative).

**c02 multiple lines.**
Why: multiple lines, not immediate point, non geometric shapes.
Prediction: the model is going to find it difficult to keep track of multiple lines, and the
introduction of organic shaped lines will make it hard to pinpoint the data. In other words, hard
to identify "which" to mark as "at x = a, y = ?".
Proposed falsifiers (both would have to hold):
- No series swap at any queried point for any model, so "which line" is not the problem.
- Normalised error is under 3% on every queried point for every model, so "pinpointing" is not
  the problem.
Proposed by Claude: 243 values cannot all be scored. Decide the queried points before running
(endpoints, each series' peak and trough, a few named quarters). The y axis has an unlabelled
negative region, and net overseas migration goes below zero.

**c03 single-series bar, labelled (proposed by Claude).**
Why: the control. Every bar has its value printed, so reading is as easy as it gets.
Prediction: every model transcribes all five printed values correctly. Errors, if any, appear in
derived claims (ratios, totals, shares), for example water supply is about 3.1 times agriculture,
and in how "Other industries" (131 of 15,000) is described, since its bar is almost invisible.
Proposed falsifier: at least one model gets at least one of the five printed values wrong. That
would mean even labelled values are not safe to trust without a check.

**c04 horizontal grouped bars (proposed by Claude).**
Why: no data labels, so all 14 values are read from gridlines every 5 units; two similar blues
for the two series; three formal-study values sit within 0.7 of each other (12.8, 13.1, 13.5).
Prediction: models get the overall pattern right (training higher for degree holders, formal study
higher for people with no non-school qualification) but make errors of about 1 point or more on
some of the 14 values, and misrank the three close formal-study values.
Proposed falsifier: every model is within 1.0 percentage point on all 14 values and ranks the
three close values correctly.

**c05 combination chart, two axes, synthetic.**
Why: synthetic data, double axis, bar and line combination, missing labels on some points. Want to
see how models handle missing values: null, or a filled-in estimate.
Prediction: some of the points may come across as null, or filled with a guessed estimate.
Proposed falsifier: for Jan, Feb and Dec (unlabelled, truth 29, 28, 29), every model reports a
value within 1 degree and marks it as an estimate. Then the null-or-unmarked-guess hypothesis is
wrong.
Proposed by Claude, keep or delete: the dots are plotted, so the truth is not null. A flagged
estimate is acceptable; an unflagged guess or a null is the failure. Also test the dual-axis
misread: if no model reports any temperature above 50, that failure is not happening. Also look at
May to Aug, where temperature labels overlap rainfall labels.

## Experiments
- exp003 (not created yet)

## Result
Not run yet.

## Conclusion
Pending.
