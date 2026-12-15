import type { HealthProps } from '@release-console/contracts';
import { services, type HealthStatus } from './services';
import styles from './App.module.css';

const STATUS_LABEL: Record<HealthStatus, string> = {
  operational: 'Operational',
  degraded: 'Degraded',
  down: 'Down',
};

// Exposed by the federation plugin as 'health/App'.
export function App({ selectedServiceId }: HealthProps) {
  const known = services.some((service) => service.serviceId === selectedServiceId);

  return (
    <section className={styles.panel} data-testid="health">
      <header className={styles.header}>
        <h2>Service health</h2>
        <small>build {__BUILD_SHA__}</small>
      </header>

      {selectedServiceId && !known && <p>No health data for {selectedServiceId}.</p>}

      <ul className={styles.cards}>
        {services.map((service) => {
          const selected = service.serviceId === selectedServiceId;
          return (
            <li
              key={service.serviceId}
              className={styles.card}
              data-selected={selected}
              data-muted={known && !selected}
              aria-current={selected || undefined}
            >
              <strong>{service.serviceId}</strong>
              <span className={styles.status} data-status={service.status}>
                {STATUS_LABEL[service.status]}
              </span>
              <dl>
                <dt>Latency</dt>
                <dd>{service.status === 'down' ? '—' : `${service.latencyMs} ms`}</dd>
                <dt>Errors</dt>
                <dd>{service.errorRatePercent}%</dd>
                <dt>Uptime (30 days)</dt>
                <dd>{service.uptimePercent}%</dd>
              </dl>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default App;
