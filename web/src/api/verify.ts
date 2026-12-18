import { exampleResult } from '../mocks/exampleResult';
import { placeholderResult } from '../mocks/placeholderResult';
import type { VerificationResult } from '../types/results';

/*
  The ONLY place the frontend talks to the backend.
  For now it is a mock: it waits a few seconds and returns example or
  placeholder data (see RESULT_SOURCE). No AI looks at the image yet.
  When Orlando's API exists, replace the body of analyseImage with a real
  fetch() call. No screen needs to change, as long as the result keeps the
  VerificationResult shape.

  Testing the error screen: open the app with ?demo=error at the end of the
  address, e.g. http://localhost:5173/?demo=error
*/

/** An error with a message that is safe to show to the user. */
/*
  ONE SETTING controls what the results screens show until the backend exists:
  - 'example':     a hand-written result for the US Pedestrian Deaths chart, to show
                   how real results will look
  - 'placeholder': "…will appear here" text in every part of the results
  - 'none':        the backend is connected; no notice is shown
  When the backend is ready: replace the body of analyseImage with fetch()
  and set this to 'none'.
*/
export type ResultSource = 'example' | 'placeholder' | 'none';
export const RESULT_SOURCE: ResultSource = 'example';

export class AnalysisError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AnalysisError';
  }
}

const MOCK_DELAY_MS = 8000;

export async function analyseImage(
  file: File,
  signal: AbortSignal,
): Promise<VerificationResult> {
  await wait(MOCK_DELAY_MS, signal);

  if (new URLSearchParams(window.location.search).get('demo') === 'error') {
    throw new AnalysisError(
      'Model B did not respond in time, so the results could not be compared. Your image was not saved.',
    );
  }

  const mock = RESULT_SOURCE === 'placeholder' ? placeholderResult : exampleResult;
  return { ...mock, imageName: file.name };
}

/** Waits for ms milliseconds, or stops early if the user cancels. */
function wait(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(resolve, ms);
    signal.addEventListener(
      'abort',
      () => {
        window.clearTimeout(timer);
        reject(new DOMException('Analysis cancelled', 'AbortError'));
      },
      { once: true },
    );
  });
}
