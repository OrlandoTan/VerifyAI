import { useState } from 'react';
import { Button } from './components/Button';
import { PageHeading } from './components/PageHeading';

type Screen = 'upload' | 'results';

function App() {
  const [screen, setScreen] = useState<Screen>('upload');
  const [hasNavigated, setHasNavigated] = useState(false);

  function goTo(nextScreen: Screen) {
    setHasNavigated(true);
    setScreen(nextScreen);
  }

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
          <>
            <PageHeading focusOnMount={hasNavigated}>Upload an image</PageHeading>
            <p className="mt-4 text-muted">Temporary test screen.</p>
            <div className="mt-8">
              <Button onClick={() => goTo('results')}>Analyse image</Button>
            </div>
          </>
        )}

        {screen === 'results' && (
          <>
            <PageHeading focusOnMount={hasNavigated}>Verification results</PageHeading>
            <p className="mt-4 text-muted">Temporary test screen.</p>
            <div className="mt-8">
              <Button variant="secondary" onClick={() => goTo('upload')}>
                Analyse another image
              </Button>
            </div>
          </>
        )}
      </main>

      <footer className="bg-navy text-white">
        <div className="mx-auto max-w-5xl px-5 py-6">
          <p>VerifyAI is a tool for checking, not a guarantee of accuracy.</p>
        </div>
      </footer>
    </>
  );
}

export default App;