import { StatusLabel } from '@release-console/ui/StatusLabel';
import type { Release } from '../types/release';
import { countByStatus } from '../utils/countByStatus';
import { STATUS_INFO } from '../utils/statusInfo';
import styles from './StatusSummary.module.css';

interface StatusSummaryProps {
  releases: readonly Release[];
}

export function StatusSummary({ releases }: StatusSummaryProps) {
  return (
    <ul className={styles.summary} aria-label="Releases by status">
      {countByStatus(releases).map(({ status, count }) => (
        <li key={status}>
          <StatusLabel tone={STATUS_INFO[status].tone}>
            {count} {STATUS_INFO[status].label.toLowerCase()}
          </StatusLabel>
        </li>
      ))}
    </ul>
  );
}
