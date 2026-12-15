declare module 'releases/App' {
  import type { ComponentType } from 'react';
  import type { ReleasesProps } from '@release-console/contracts';
  const App: ComponentType<ReleasesProps>;
  export default App;
}

declare module 'health/App' {
  import type { ComponentType } from 'react';
  import type { HealthProps } from '@release-console/contracts';
  const App: ComponentType<HealthProps>;
  export default App;
}
