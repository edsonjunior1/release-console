import { useState } from 'react';
import type { ReleasesProps, ServiceId } from '@release-console/contracts';
import { filterByService } from './filterByService';
import { releases, type ReleaseStatus } from './releases';
import styles from './App.module.css';

const SERVICES = [...new Set(releases.map((release) => release.serviceId))].sort();

const STATUS_LABEL: Record<ReleaseStatus, string> = {
  deployed: 'Deployed',
  'in-progress': 'In progress',
  'rolled-back': 'Rolled back',
};

const dateFormat = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'UTC',
});

// Exposed by the federation plugin as 'releases/App'.
export function App({ selectedServiceId, onSelectService }: ReleasesProps) {
  const [localServiceId, setLocalServiceId] = useState<ServiceId>();
  const [openId, setOpenId] = useState<string>();

  // Controlled by the host when it passes a handler, standalone otherwise.
  const serviceId = onSelectService ? selectedServiceId : localServiceId;
  const selectService = onSelectService ?? setLocalServiceId;
  const visible = filterByService(releases, serviceId);

  return (
    <section className={styles.panel} data-testid="releases">
      <header className={styles.header}>
        <h2>Releases ({visible.length})</h2>
        <small>build {__BUILD_SHA__}</small>
      </header>

      <div className={styles.filter} role="group" aria-label="Filter by service">
        {[undefined, ...SERVICES].map((id) => (
          <button
            key={id ?? 'all'}
            type="button"
            aria-pressed={serviceId === id}
            onClick={() => selectService(id)}
          >
            {id ?? 'all'}
          </button>
        ))}
      </div>

      {visible.length === 0 && <p>No releases for {serviceId}.</p>}

      <ul className={styles.list}>
        {visible.map((release) => {
          const open = release.id === openId;
          return (
            <li key={release.id}>
              <button
                type="button"
                className={styles.row}
                aria-expanded={open}
                onClick={() => setOpenId(open ? undefined : release.id)}
              >
                <strong>
                  {release.serviceId} {release.version}
                </strong>
                <span className={styles.status} data-status={release.status}>
                  {STATUS_LABEL[release.status]}
                </span>
                <span className={styles.summary}>{release.summary}</span>
              </button>
              {open && (
                <div className={styles.detail}>
                  <p>
                    {release.author} · {dateFormat.format(new Date(release.releasedAt))} UTC
                  </p>
                  <ul>
                    {release.changes.map((change) => (
                      <li key={change}>{change}</li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default App;
