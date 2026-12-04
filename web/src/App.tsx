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

      <main id="main-content" tabIndex={-1} className="mx-auto max-w-3xl px-5 py-10 focus:outline-none">
        <h1 className="text-3xl font-bold">Check AI descriptions of charts</h1>
        <p className="mt-4 text-muted">Frontend setup in progress.</p>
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