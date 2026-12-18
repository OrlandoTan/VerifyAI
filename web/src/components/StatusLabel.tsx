import type { FieldStatus } from '../types/results';

const labels: Record<FieldStatus, { text: string; classes: string }> = {
  match: { text: 'Match', classes: 'border-match bg-match-bg text-match' },
  mismatch: { text: 'Mismatch', classes: 'border-error bg-error-bg text-error' },
  uncertain: { text: 'Uncertain', classes: 'border-uncertain bg-uncertain-bg text-uncertain' },
};

/* Coloured pill with a word in it: the word carries the meaning, not the colour. */
export function StatusLabel({ status }: { status: FieldStatus }) {
  const { text, classes } = labels[status];
  return (
    <span className={`inline-block rounded-full border px-3 py-0.5 font-bold ${classes}`}>
      {text}
    </span>
  );
}
