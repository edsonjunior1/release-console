import { lazy } from 'react';
import { RemoteBoundary } from './RemoteBoundary';
import { useSelectedService } from './useSelectedService';
import styles from './App.module.css';
import './global.css';

const Releases = lazy(() => import('releases/App'));
const Health = lazy(() => import('health/App'));

// The first six digits of a commit are also a colour, so a new build is visible at a glance.
const BUILD_COLOR = `#${__BUILD_SHA__.slice(0, 6)}`;

export function App() {
  const [serviceId, selectService] = useSelectedService();

  return (
    <main className={styles.layout}>
      <header className={styles.header}>
        <h1>Release Console</h1>
        <span className={styles.build}>
          <span className={styles.swatch} style={{ background: BUILD_COLOR }} aria-hidden="true" />
          shell {__BUILD_SHA__}
        </span>
      </header>
      <RemoteBoundary title="Service health">
        <Health selectedServiceId={serviceId} />
      </RemoteBoundary>
      <RemoteBoundary title="Releases">
        <Releases selectedServiceId={serviceId} onSelectService={selectService} />
      </RemoteBoundary>
    </main>
  );
}

export default App;
