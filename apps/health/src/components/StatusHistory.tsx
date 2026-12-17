import type { HealthStatus } from '../types/health';
import styles from './StatusHistory.module.css';

const describe = (days: HealthStatus[]) => {
  const count = (status: HealthStatus) => days.filter((day) => day === status).length;
  return `Last ${days.length} days: ${count('down')} down, ${count('degraded')} degraded`;
};

interface StatusHistoryProps {
  /** Worst status of each day, oldest first. */
  days: HealthStatus[];
}

export function StatusHistory({ days }: StatusHistoryProps) {
  return (
    <span className={styles.days} role="img" aria-label={describe(days)}>
      {days.map((day, index) => (
        // The position is the identity of a day: the list is never reordered.
        <span key={index} data-status={day} />
      ))}
    </span>
  );
}
