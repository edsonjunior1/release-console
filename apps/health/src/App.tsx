import type { HealthProps } from '@release-console/contracts';
import { services, type HealthStatus } from './services';
import styles from './App.module.css';

const STATUS_LABEL: Record<HealthStatus, string> = {
  operational: 'Operational',
  degraded: 'Degraded',
  down: 'Down',
};

// Problems first: they are what someone opens this panel for.
const SEVERITY: Record<HealthStatus, number> = { down: 0, degraded: 1, operational: 2 };
const ordered = [...services].sort((a, b) => SEVERITY[a.status] - SEVERITY[b.status]);

const describeDays = (days: HealthStatus[]) => {
  const count = (status: HealthStatus) => days.filter((day) => day === status).length;
  return `Last ${days.length} days: ${count('down')} down, ${count('degraded')} degraded`;
};

// The first six digits of a commit are also a colour, so a new build is visible at a glance.
const BUILD_COLOR = `#${__BUILD_SHA__.slice(0, 6)}`;

// Exposed by the federation plugin as 'health/App'.
export function App({ selectedServiceId }: HealthProps) {
  const known = services.some((service) => service.serviceId === selectedServiceId);

  return (
    <section className={styles.panel} data-testid="health">
      <header className={styles.header}>
        <h2>Service health</h2>
        <span className={styles.build}>
          <span className={styles.swatch} style={{ background: BUILD_COLOR }} aria-hidden="true" />
          health {__BUILD_SHA__}
        </span>
      </header>

      {selectedServiceId && !known && <p className={styles.empty}>No health data for {selectedServiceId}.</p>}

      <ul className={styles.list}>
        {ordered.map((service) => {
          const selected = service.serviceId === selectedServiceId;
          return (
            <li
              key={service.serviceId}
              className={styles.service}
              data-selected={selected}
              aria-current={selected || undefined}
            >
              <strong>{service.serviceId}</strong>
              <span className={styles.status} data-status={service.status}>
                {STATUS_LABEL[service.status]}
              </span>
              <span className={styles.days} role="img" aria-label={describeDays(service.days)}>
                {service.days.map((day, index) => (
                  <span key={index} data-status={day} />
                ))}
              </span>
              <span className={styles.metric}>{service.uptimePercent}% in 30 days</span>
              <span className={`${styles.metric} ${styles.latency}`}>
                {service.status === 'down' ? 'no response' : `${service.latencyMs} ms`}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default App;
