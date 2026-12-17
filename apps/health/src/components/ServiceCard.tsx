import { StatusLabel, type StatusTone } from '@release-console/ui/StatusLabel';
import type { HealthStatus, ServiceHealth } from '../types/health';
import { StatusHistory } from './StatusHistory';
import styles from './ServiceCard.module.css';

const STATUS: Record<HealthStatus, { label: string; tone: StatusTone }> = {
  operational: { label: 'Operational', tone: 'ok' },
  degraded: { label: 'Degraded', tone: 'warn' },
  down: { label: 'Down', tone: 'bad' },
};

interface ServiceCardProps {
  service: ServiceHealth;
  selected: boolean;
}

export function ServiceCard({ service, selected }: ServiceCardProps) {
  const { label, tone } = STATUS[service.status];

  return (
    <li className={styles.card} data-selected={selected} aria-current={selected || undefined}>
      <div className={styles.line}>
        <strong>{service.serviceId}</strong>
        <StatusLabel tone={tone}>{label}</StatusLabel>
      </div>
      <StatusHistory days={service.days} />
      <div className={`${styles.line} ${styles.metrics}`}>
        <span>{service.uptimePercent}% in 30 days</span>
        <span>{service.status === 'down' ? 'no response' : `${service.latencyMs} ms`}</span>
      </div>
    </li>
  );
}
