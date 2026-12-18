/*
  PROPOSED results format: a draft for Role 1 (Orlando) to accept or change.

  This is what the frontend needs from the backend after an image is analysed.
  It was written by the frontend, not agreed with the backend yet. When the real
  format is decided, update this file; TypeScript will then show every screen
  that needs changing.

  Design choices:
  - Works for any number of models (the URD says two now; a third may come later).
  - Chart data is stored as series + rows, so any line or bar chart fits,
    not just the two named series in the Figma prototype.
  - "Agreement" describes how much the models agree, NOT whether they are right
    (URD 3.4 and FR08).
*/

export interface ModelInfo {
  /** Short stable id used to link statements to a model, e.g. "a". */
  id: string;
  /** Name shown to the user, e.g. "Model A". */
  name: string;
}

/** Structured information one model extracted from the chart. */
export interface ExtractedChart {
  chartType: string;
  title: string | null;
  /** Unit of the values, e.g. "%". null if the chart shows none. */
  unit: string | null;
  /** Label of the category axis, e.g. "Year". */
  categoryLabel: string;
  /** Names of the data series, e.g. ["Norland", "Estovia"]. */
  series: string[];
  /** One row per category. values[i] belongs to series[i]; null = not read. */
  rows: { category: string; values: (number | null)[] }[];
  /** Trends the model described, in plain sentences. */
  trends: string[];
}

export interface ModelResponse {
  modelId: string;
  /** "failed" when this model gave no usable answer (FR09). */
  status: 'ok' | 'failed';
  /** The model's full plain-text description. */
  description: string;
  extracted: ExtractedChart | null;
  /** Plain-language reason, only when status is "failed". */
  errorMessage?: string;
}

export type FindingKind = 'disagreement' | 'uncertain' | 'agreement';

export interface Finding {
  id: string;
  kind: FindingKind;
  /** One-line summary, shown as a heading. */
  title: string;
  /** What each model said about this point. */
  statements: { modelId: string; text: string }[];
  /** What this means for the user. */
  explanation: string;
}

export type FieldStatus = 'match' | 'mismatch' | 'uncertain';

/** One row of the structured comparison table. */
export interface FieldComparison {
  field: string;
  values: { modelId: string; value: string }[];
  status: FieldStatus;
}

export type AgreementLevel = 'high' | 'medium' | 'low';

export interface VerificationResult {
  imageName: string;
  models: ModelInfo[];
  responses: ModelResponse[];
  /** Agreement indicator (FR08). How it is calculated is still to be defined. */
  agreement: {
    level: AgreementLevel;
    /** e.g. "High agreement between models" */
    label: string;
  };
  /** Overall conclusion, 1–3 sentences (FR07). */
  conclusion: string;
  /** The most important differences, 1–3 sentences. */
  keyFindings: string;
  findings: Finding[];
  fieldComparison: FieldComparison[];
}
