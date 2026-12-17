import type { ReactNode } from 'react';
import styles from './StatusLabel.module.css';

export type StatusTone = 'ok' | 'warn' | 'bad';

interface StatusLabelProps {
  tone: StatusTone;
  children: ReactNode;
}

export function StatusLabel({ tone, children }: StatusLabelProps) {
  return (
    <span className={styles.status} data-tone={tone}>
      {children}
    </span>
  );
}
