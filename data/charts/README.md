# Chart evaluation set

Five charts with known data, used to test what AI models get wrong when they describe a chart.
Used first by [H003](../../playground/hypotheses/H003-chart-errors-and-which-checks-catch-them.md).

## Layout (one folder per chart)

```
cNN_short_name/
  chart.png        the image the models see
  truth.csv        the exact data behind it: one header row, plain numbers, no title or footnotes
  meta.json        what a CSV cannot hold: chart type, axes, units, which labels are shown (to be written)
  source.md        provenance only: URL, date accessed, licence, published title and notes
  source_raw.csv   the original download, unchanged (real-data charts only)
```

## The five charts

- **c01** Stacked bar, positive and negative values, thin segments, 8 cities by 3 components. ABS.
- **c02** Three smooth lines over 81 quarters, one series crossing zero, no data labels. ABS.
- **c03** Single-series bar with a data label on every bar. ABS. The easy control.
- **c04** Horizontal grouped bars, 7 qualifications by 2 measures, no data labels. ABS.
- **c05** Bar and line combination on two y axes, some labels missing or overlapping. Synthetic.

## Rules

- A chart's `chart.png` and `truth.csv` do not change once a recorded experiment has used them.
  Results refer to them by folder name. To change a chart, make a new folder.
- Loaders read `truth.csv` by that exact name (lower case).
- Predictions and "what would prove this wrong" do not live here. They live in the hypothesis file.

## Known limits

- The ABS charts are public, so a model might partly recall them instead of reading the image.
  c05 is synthetic to avoid that.
- Image sizes differ (c01 is 2700x1500, c05 is 877x543), so resolution is a confound.
