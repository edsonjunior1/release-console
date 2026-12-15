// Exposed by the federation plugin as 'health/App'.
// Consumers render it lazily via `lazyProvider('health', 'App')`.
export function App() {
  return (
    <section data-testid="health">
      <h1>Hello from health</h1>
    </section>
  );
}

export default App;
