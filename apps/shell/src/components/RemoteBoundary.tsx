import { Component, Suspense, type ReactNode } from 'react';
import styles from './RemoteBoundary.module.css';

interface Props {
  title: string;
  children: ReactNode;
}

/**
 * Keeps one unavailable remote from taking down the console. React still logs
 * the technical error to the browser console.
 */
export class RemoteBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    const { title, children } = this.props;

    if (this.state.failed) {
      return (
        <div className={styles.fallback} role="alert">
          <h2>{title} is unavailable</h2>
          <p>We could not load this panel. The rest of the console keeps working.</p>
          {/* React.lazy caches the failure, so only a reload tries again. */}
          <button type="button" onClick={() => window.location.reload()}>
            Try again
          </button>
        </div>
      );
    }

    return (
      <Suspense fallback={<p className={styles.loading}>Loading {title.toLowerCase()}…</p>}>
        {children}
      </Suspense>
    );
  }
}
