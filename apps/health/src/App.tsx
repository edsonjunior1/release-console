import type { HealthProps } from '@release-console/contracts';
import { Panel } from '@release-console/ui/Panel';
import { ServiceCard } from './components/ServiceCard';
import { services } from './data/services';
import { sortBySeverity } from './utils/sortBySeverity';
import styles from './App.module.css';

const ordered = sortBySeverity(services);

// Exposed by the federation plugin as 'health/App'.
export function App({ selectedServiceId }: HealthProps) {
  const known = services.some((service) => service.serviceId === selectedServiceId);

  return (
    <Panel app="health" sha={__BUILD_SHA__} title="Service health">
      {selectedServiceId && !known && <p className={styles.empty}>No health data for {selectedServiceId}.</p>}
      <ul className={styles.list}>
        {ordered.map((service) => (
          <ServiceCard
            key={service.serviceId}
            service={service}
            selected={service.serviceId === selectedServiceId}
          />
        ))}
      </ul>
    </Panel>
  );
}

export default App;
