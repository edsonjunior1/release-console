import { lazy } from 'react';
import { RemoteBoundary } from './RemoteBoundary';
import { useSelectedService } from './useSelectedService';
import styles from './App.module.css';
import './global.css';

const Releases = lazy(() => import('releases/App'));
const Health = lazy(() => import('health/App'));

export function App() {
  const [serviceId, selectService] = useSelectedService();

  return (
    <main className={styles.layout}>
      <header className={styles.header}>
        <h1>Release Console</h1>
        <small>shell build {__BUILD_SHA__}</small>
      </header>
      <RemoteBoundary title="Releases">
        <Releases selectedServiceId={serviceId} onSelectService={selectService} />
      </RemoteBoundary>
      <RemoteBoundary title="Service health">
        <Health selectedServiceId={serviceId} />
      </RemoteBoundary>
    </main>
  );
}

export default App;
