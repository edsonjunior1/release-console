import styles from './BuildTag.module.css';

interface BuildTagProps {
  app: string;
  /** Short commit hash the app was built from. */
  sha: string;
}

/**
 * Shows which build of an app is running. The first six digits of a commit are also
 * a colour, so a new build is visible at a glance.
 */
export function BuildTag({ app, sha }: BuildTagProps) {
  return (
    <span className={styles.build}>
      <span className={styles.swatch} style={{ background: `#${sha.slice(0, 6)}` }} aria-hidden="true" />
      {app} {sha}
    </span>
  );
}
