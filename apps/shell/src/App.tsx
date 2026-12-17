import { lazy } from 'react';
import { BuildTag } from '@release-console/ui/BuildTag';
import { RemoteBoundary } from './components/RemoteBoundary';
import { useSelectedService } from './hooks/useSelectedService';
import styles from './App.module.css';

const Releases = lazy(() => import('releases/App'));
const Health = lazy(() => import('health/App'));

export function App() {
  const [serviceId, selectService] = useSelectedService();

  return (
    <main className={styles.layout}>
      <header className={styles.header}>
        <h1>Release Console</h1>
        <BuildTag app="shell" sha={__BUILD_SHA__} />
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
