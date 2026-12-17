import type { ReactNode } from 'react';
import { formatDay, formatWeekday } from '../utils/formatDate';
import styles from './ReleaseDay.module.css';

interface ReleaseDayProps {
  /** YYYY-MM-DD, in UTC. */
  day: string;
  children: ReactNode;
}

export function ReleaseDay({ day, children }: ReleaseDayProps) {
  return (
    <div className={styles.day}>
      <h3>
        {formatDay(day)} <span>{formatWeekday(day)}</span>
      </h3>
      <ul className={styles.list}>{children}</ul>
    </div>
  );
}
