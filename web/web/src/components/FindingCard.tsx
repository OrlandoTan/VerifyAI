import type { Finding, ModelInfo } from '../types/results';
import { modelName } from '../utils/models';

interface FindingCardProps {
  finding: Finding;
  models: ModelInfo[];
}

/*
  One finding: what each model said, then what it means.
  The title is an h3, so screen-reader users can jump between findings with
  the H key, inside the h2 sections ("Disagreements", ...).
*/
export function FindingCard({ finding, models }: FindingCardProps) {
  return (
    <article className="mt-4 rounded-lg border border-border bg-white p-5">
      <h3 className="text-lg font-bold">{finding.title}</h3>
      <dl className="mt-3 space-y-3">
        {finding.statements.map((statement) => (
          <div key={statement.modelId}>
            <dt className="font-bold text-muted">
              {modelName(models, statement.modelId)} said
            </dt>
            <dd>{statement.text}</dd>
          </div>
        ))}
        <div className="rounded-md bg-soft-blue p-3">
          <dt className="font-bold">What this means</dt>
          <dd>{finding.explanation}</dd>
        </div>
      </dl>
    </article>
  );
}

