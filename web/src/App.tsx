import { Button } from './components/Button';

function App() {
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
        <h1 className="text-3xl font-bold">Check AI descriptions of charts</h1>
        <p className="mt-4 text-muted">Frontend setup in progress.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button onClick={() => console.log('Primary clicked')}>Analyse image</Button>
          <Button variant="secondary" onClick={() => console.log('Secondary clicked')}>
            Read full model responses
          </Button>
        </div>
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