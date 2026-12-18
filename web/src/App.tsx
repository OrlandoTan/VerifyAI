import { useCallback, useState } from 'react';
import { ComparisonScreen } from './screens/ComparisonScreen';
import { ProcessingScreen } from './screens/ProcessingScreen';
import { ResponsesScreen } from './screens/ResponsesScreen';
import { SummaryScreen } from './screens/SummaryScreen';
import { UploadScreen } from './screens/UploadScreen';
import type { VerificationResult } from './types/results';

type Screen = 'upload' | 'processing' | 'summary' | 'comparison' | 'responses';

/*
  App holds the state that is shared between screens (the chosen file, its
  preview and the result) and decides which screen to show.
  Like a parent component in Angular passing @Input()s down and listening to
  @Output()s: here the "outputs" are the onSomething functions.
*/
function App() {
  const [screen, setScreen] = useState<Screen>('upload');
  // Focus moves to the new heading only after the user has navigated,
  // not on first page load.
  const [hasNavigated, setHasNavigated] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<VerificationResult | null>(null);

  function goTo(nextScreen: Screen) {
    setHasNavigated(true);
    setScreen(nextScreen);
    window.scrollTo(0, 0);
  }

  function changeFile(nextFile: File | null) {
    // Free the memory used by the previous preview before making a new one.
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(nextFile);
    setPreviewUrl(nextFile ? URL.createObjectURL(nextFile) : null);
  }

  function startAgain() {
    changeFile(null);
    setResult(null);
    goTo('upload');
  }

  // useCallback keeps the same function between renders, a good habit for
  // functions passed into screens that run effects.
  const handleSuccess = useCallback((nextResult: VerificationResult) => {
    setResult(nextResult);
    setHasNavigated(true);
    setScreen('summary');
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-navy focus:px-4 focus:py-3 focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <header className="bg-navy text-white">
        <div className="mx-auto max-w-5xl px-5 py-4">
          <p className="text-xl font-bold">VerifyAI</p>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-3xl px-5 py-10">
        {screen === 'upload' && (
          <UploadScreen
            file={file}
            previewUrl={previewUrl}
            focusHeading={hasNavigated}
            onFileChange={changeFile}
            onAnalyse={() => goTo('processing')}
          />
        )}

        {screen === 'processing' && file && (
          <ProcessingScreen
            file={file}
            focusHeading={hasNavigated}
            onSuccess={handleSuccess}
            onChooseAnother={startAgain}
          />
        )}

        {screen === 'summary' && result && (
          <SummaryScreen
            result={result}
            focusHeading={hasNavigated}
            onViewComparison={() => goTo('comparison')}
            onViewResponses={() => goTo('responses')}
            onStartAgain={startAgain}
          />
        )}

        {screen === 'comparison' && result && (
          <ComparisonScreen
            result={result}
            focusHeading={hasNavigated}
            onBack={() => goTo('summary')}
            onViewResponses={() => goTo('responses')}
          />
        )}

        {screen === 'responses' && result && (
          <ResponsesScreen
            result={result}
            previewUrl={previewUrl}
            focusHeading={hasNavigated}
            onBack={() => goTo('summary')}
            onStartAgain={startAgain}
          />
        )}
      </main>

      <footer className="bg-navy text-white">
        <div className="mx-auto max-w-5xl px-5 py-6">
          <p className="font-bold">VerifyAI</p>
          <p>A tool for checking, not a guarantee of accuracy.</p>
          <p>Images are sent to external AI providers for analysis and are not saved by VerifyAI.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
