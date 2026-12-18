import { BackLink } from '../components/BackLink';
import { Button } from '../components/Button';
import { DataTable } from '../components/DataTable';
import { Disclosure } from '../components/Disclosure';
import { FindingSection } from '../components/FindingSection';
import { PageHeading } from '../components/PageHeading';
import { PlaceholderNotice } from '../components/PlaceholderNotice';
import { StatusLabel } from '../components/StatusLabel';
import type { FindingKind, VerificationResult } from '../types/results';

interface ComparisonScreenProps {
  result: VerificationResult;
  focusHeading: boolean;
  onBack: () => void;
  onViewResponses: () => void;
}

export function ComparisonScreen({
  result,
  focusHeading,
  onBack,
  onViewResponses,
}: ComparisonScreenProps) {
  const { models, findings, fieldComparison } = result;
  const byKind = (kind: FindingKind) => findings.filter((finding) => finding.kind === kind);

  return (
    <>
      <BackLink onClick={onBack}>Back to results</BackLink>
      <PageHeading focusOnMount={focusHeading}>Detailed comparison</PageHeading>
      <p className="mt-4 text-lg">
        What each model said about each point. Disagreements are listed first, because they
        are the most likely to need checking.
      </p>
      <PlaceholderNotice />

      {/* Disagreements first (Project Outline), agreements last. */}
      <FindingSection
        heading="Disagreements"
        emptyText="The models did not disagree on any point."
        findings={byKind('disagreement')}
        models={models}
      />
      <FindingSection
        heading="Uncertain"
        emptyText="No uncertain points were found."
        findings={byKind('uncertain')}
        models={models}
      />
      <FindingSection
        heading="Agreements"
        emptyText="The models did not agree on any point."
        findings={byKind('agreement')}
        models={models}
      />

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Extracted values</h2>
        <Disclosure summary="Compare extracted values field by field">
          <p className="mt-3">
            The status shows whether the models gave the same value. It does not show whether
            the value is correct.
          </p>
          <DataTable
            caption="Values extracted by each model"
            columns={['Field', ...models.map((model) => model.name), 'Status']}
            rows={fieldComparison.map((row) => ({
              header: row.field,
              cells: [
                ...models.map(
                  (model) =>
                    row.values.find((value) => value.modelId === model.id)?.value ?? 'Not given',
                ),
                <StatusLabel status={row.status} />,
              ],
            }))}
          />
        </Disclosure>
      </section>

      <div className="mt-10 flex flex-wrap gap-4">
        <Button onClick={onViewResponses}>Read full model responses</Button>
        <Button variant="secondary" onClick={onBack}>
          Back to results
        </Button>
      </div>
    </>
  );
}
