// Exposed by the federation plugin as 'releases/App'.
// Consumers render it lazily via `lazyProvider('releases', 'App')`.
export function App() {
  return (
    <section data-testid="releases">
      <h1>Hello from releases</h1>
    </section>
  );
}

export default App;
