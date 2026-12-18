import { useEffect, useEffectEvent, useState } from 'react';
import { AnalysisError, analyseImage } from '../api/verify';
import { Button } from '../components/Button';
import { PageHeading } from '../components/PageHeading';
import { StatusRegion } from '../components/StatusRegion';
import type { VerificationResult } from '../types/results';

interface ProcessingScreenProps {
  file: File;
  focusHeading: boolean;
  onSuccess: (result: VerificationResult) => void;
  onChooseAnother: () => void;
}

const SLOW_AFTER_MS = 15000;

export function ProcessingScreen({
  file,
  focusHeading,
  onSuccess,
  onChooseAnother,
}: ProcessingScreenProps) {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');

  // useEffectEvent: lets the effect call the latest onSuccess without
  // restarting the analysis every time App re-renders.
  const handleSuccess = useEffectEvent(onSuccess);

  // Start the analysis when the screen opens, and again on every "Try again".
  useEffect(() => {
    const controller = new AbortController();
    const slowTimer = window.setTimeout(
      () => setStatusMessage('Still analysing. Some images take longer.'),
      SLOW_AFTER_MS,
    );

    analyseImage(file, controller.signal)
      .then((result) => handleSuccess(result))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return; // user left the screen: ignore
        const message =
          error instanceof AnalysisError
            ? error.message
            : 'Something went wrong while analysing your image. Your image was not saved.';
        setErrorMessage(message);
      })
      .finally(() => window.clearTimeout(slowTimer));

    // Cleanup runs when the user leaves the screen or retries: stop the request.
    return () => {
      controller.abort();
      window.clearTimeout(slowTimer);
    };
  }, [file, attempt]);

  function retry() {
    setErrorMessage(null);
    setStatusMessage('Trying again.');
    setAttempt((current) => current + 1);
  }

  if (errorMessage) {
    return (
      <>
        {/* key makes React create a new heading, so focus moves to it and
            the screen reader reads "Analysis failed" straight away. */}
        <PageHeading key="error" focusOnMount>
          Analysis failed
        </PageHeading>
        <div className="mt-6 rounded-lg border-l-[6px] border-error bg-error-bg p-6">
          <h2 className="text-xl font-bold">
            We could not complete the analysis
          </h2>
          <p className="mt-2">{errorMessage}</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Button onClick={retry}>Try again</Button>
            <Button variant="secondary" onClick={onChooseAnother}>
              Choose a different image
            </Button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeading key="loading" focusOnMount={focusHeading || attempt > 0}>
        Analysing your image
      </PageHeading>
      <p className="mt-4 text-lg">
        Two AI models are describing <strong>{file.name}</strong> separately. VerifyAI then
        compares what they said. This usually takes less than a minute.
      </p>

      <div className="mt-8 flex items-center gap-4 rounded-lg border border-border bg-white p-6">
        <span
          aria-hidden="true"
          className="size-8 shrink-0 animate-spin rounded-full border-4 border-soft-blue border-t-primary"
        />
        <StatusRegion message={statusMessage || 'Analysis in progress…'} />
      </div>

      <h2 className="mt-8 text-xl font-bold">What happens now</h2>
      <ol className="mt-3 list-decimal space-y-1 pl-6">
        <li>Model A and Model B each describe the chart and extract its data.</li>
        <li>VerifyAI compares the two answers.</li>
        <li>You get a summary of agreements, disagreements and uncertain points.</li>
      </ol>

      <div className="mt-8">
        <Button variant="secondary" onClick={onChooseAnother}>
          Cancel
        </Button>
      </div>
    </>
  );
}
