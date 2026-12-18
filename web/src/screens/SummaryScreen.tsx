import { Button } from '../components/Button';
import { CountSummary } from '../components/CountSummary';
import { Notice } from '../components/Notice';
import { PageHeading } from '../components/PageHeading';
import { PlaceholderNotice } from '../components/PlaceholderNotice';
import type { AgreementLevel, FindingKind, VerificationResult } from '../types/results';

// Colour follows the level, but the label text always says the level in words.
const levelClasses: Record<AgreementLevel, string> = {
  high: 'border-match bg-match-bg text-match',
  medium: 'border-uncertain bg-uncertain-bg text-uncertain',
  low: 'border-error bg-error-bg text-error',
};

interface SummaryScreenProps {
  result: VerificationResult;
  focusHeading: boolean;
  onViewComparison: () => void;
  onViewResponses: () => void;
  onStartAgain: () => void;
}

export function SummaryScreen({
  result,
  focusHeading,
  onViewComparison,
  onViewResponses,
  onStartAgain,
}: SummaryScreenProps) {
  const count = (kind: FindingKind) =>
    result.findings.filter((finding) => finding.kind === kind).length;

  return (
    <>
      <PageHeading focusOnMount={focusHeading}>Verification results</PageHeading>
      <p className="mt-2 text-muted">Results for {result.imageName}.</p>
      <PlaceholderNotice />

      <section className="mt-8">
        <h2 className="text-2xl font-bold">Overall conclusion</h2>
        <div className="mt-4 rounded-lg border-t-[6px] border-teal bg-white p-6">
          <p className="font-bold text-muted">Agreement level</p>
          <p className={`mt-1 mb-4 inline-block rounded-full border px-4 py-1 text-xl font-bold ${levelClasses[result.agreement.level]}`}>
            {result.agreement.label}
          </p>
          <p>{result.conclusion}</p>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold">Key findings</h2>
        <p className="mt-3">{result.keyFindings}</p>
      </section>

      <Notice variant="important">
        <p>
          <strong>Important:</strong> models agreeing does not mean the description is correct.
          Check important details against the original chart.
        </p>
      </Notice>

      <section className="mt-8">
        <h2 className="text-2xl font-bold">Findings at a glance</h2>
        <CountSummary
          items={[
            { label: 'Disagreements', count: count('disagreement') },
            { label: 'Uncertain', count: count('uncertain') },
            { label: 'Agreements', count: count('agreement') },
          ]}
        />
      </section>

            <h2 className="mt-10 text-2xl font-bold">What next?</h2>
      <div className="mt-4 flex flex-wrap gap-4">
        <Button onClick={onViewComparison}>View detailed comparison</Button>
        <Button variant="secondary" onClick={onViewResponses}>
          Read full model responses
        </Button>
        <Button variant="secondary" onClick={onStartAgain}>
          Analyse another image
        </Button>
      </div>
    </>
  );
}
