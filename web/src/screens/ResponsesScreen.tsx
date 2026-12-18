import { BackLink } from '../components/BackLink';
import { Button } from '../components/Button';
import { DataTable } from '../components/DataTable';
import { Disclosure } from '../components/Disclosure';
import { ImagePreview } from '../components/ImagePreview';
import { Notice } from '../components/Notice';
import { PageHeading } from '../components/PageHeading';
import { PlaceholderNotice } from '../components/PlaceholderNotice';
import type { ExtractedChart, VerificationResult } from '../types/results';
import { modelName } from '../utils/models';

interface ResponsesScreenProps {
  result: VerificationResult;
  previewUrl: string | null;
  focusHeading: boolean;
  onBack: () => void;
  onStartAgain: () => void;
}

export function ResponsesScreen({
  result,
  previewUrl,
  focusHeading,
  onBack,
  onStartAgain,
}: ResponsesScreenProps) {
  return (
    <>
      <BackLink onClick={onBack}>Back to results</BackLink>
      <PageHeading focusOnMount={focusHeading}>Full model responses</PageHeading>
      <p className="mt-4 text-lg">Each model’s complete description of your image.</p>
      <PlaceholderNotice />

      <Notice variant="important">
        <p>
          These descriptions come straight from the AI models and have not been checked. They
          may contain errors.
        </p>
      </Notice>

      {previewUrl && <ImagePreview src={previewUrl} fileName={result.imageName} />}

      {result.responses.map((response) => {
        const name = modelName(result.models, response.modelId);
        return (
          <section
            key={response.modelId}
            className="mt-10 rounded-lg border border-border bg-white p-6"
          >
            <h2 className="text-2xl font-bold">{name} description</h2>
            {response.status === 'failed' ? (
              <p className="mt-3 font-bold text-error">
                {name} did not return a description.{' '}
                {response.errorMessage}
              </p>
            ) : (
              <p className="mt-3">{response.description}</p>
            )}
            {response.extracted && <ExtractedData model={name} data={response.extracted} />}
          </section>
        );
      })}

      <div className="mt-10 flex flex-wrap gap-4">
        <Button onClick={onBack}>Back to results</Button>
        <Button variant="secondary" onClick={onStartAgain}>
          Analyse another image
        </Button>
      </div>
    </>
  );
}

/* The structured data one model extracted, hidden until the user opens it. */
function ExtractedData({ model, data }: { model: string; data: ExtractedChart }) {
  const unitText = data.unit ? ` (${data.unit})` : '';
  const format = (value: number | null) =>
    value === null ? 'Not read' : `${value.toLocaleString('en-AU')}${data.unit ?? ''}`;

  return (
    <Disclosure summary={`Data extracted by ${model}`}>
      <dl className="mt-3 space-y-2">
        <div>
          <dt className="font-bold">Chart type</dt>
          <dd>{data.chartType}</dd>
        </div>
        <div>
          <dt className="font-bold">Title</dt>
          <dd>{data.title ?? 'No title found'}</dd>
        </div>
        <div>
          <dt className="font-bold">Trends described</dt>
          <dd>
            <ul className="list-disc pl-6">
              {data.trends.map((trend) => (
                <li key={trend}>{trend}</li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
      <DataTable
        caption={`Values extracted by ${model}${unitText}`}
        columns={[data.categoryLabel, ...data.series]}
        rows={data.rows.map((row) => ({
          header: row.category,
          cells: row.values.map(format),
        }))}
      />
    </Disclosure>
  );
}
