import type { Finding, ModelInfo } from '../types/results';
import { FindingCard } from './FindingCard';

interface FindingSectionProps {
  heading: string;
  /** Shown when the list is empty, e.g. "No disagreements were found." */
  emptyText: string;
  findings: Finding[];
  models: ModelInfo[];
}

/* An h2 section with a count, followed by its findings (or an empty message). */
export function FindingSection({ heading, emptyText, findings, models }: FindingSectionProps) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold">
        {heading} ({findings.length})
      </h2>
      {findings.length === 0 ? (
        <p className="mt-3">{emptyText}</p>
      ) : (
        findings.map((finding) => (
          <FindingCard key={finding.id} finding={finding} models={models} />
        ))
      )}
    </section>
  );
}
