import type { ReactNode } from 'react';
import { BuildTag } from './BuildTag';
import styles from './Panel.module.css';

interface PanelProps {
  /** Name of the remote that owns the panel. */
  app: string;
  sha: string;
  title: ReactNode;
  children: ReactNode;
}

/** Frame of a remote: its title, its build and the design tokens its content uses. */
export function Panel({ app, sha, title, children }: PanelProps) {
  return (
    <section className={styles.panel} data-testid={app}>
      <header className={styles.header}>
        <h2>{title}</h2>
        <BuildTag app={app} sha={sha} />
      </header>
      {children}
    </section>
  );
}
