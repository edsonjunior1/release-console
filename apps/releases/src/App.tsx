import { useState } from 'react';
import type { ReleasesProps, ServiceId } from '@release-console/contracts';
import { filterByService } from './filterByService';
import { groupByDay } from './groupByDay';
import { releases, type ReleaseStatus } from './releases';
import styles from './App.module.css';

const SERVICES = [...new Set(releases.map((release) => release.serviceId))].sort();

const STATUS_LABEL: Record<ReleaseStatus, string> = {
  deployed: 'Deployed',
  'in-progress': 'In progress',
  'rolled-back': 'Rolled back',
};

const utcFormat = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' });
const dayFormat = utcFormat({ month: 'short', day: 'numeric' });
const weekdayFormat = utcFormat({ weekday: 'long' });
const timeFormat = utcFormat({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

// The first six digits of a commit are also a colour, so a new build is visible at a glance.
const BUILD_COLOR = `#${__BUILD_SHA__.slice(0, 6)}`;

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
        <span className={styles.build}>
          <span className={styles.swatch} style={{ background: BUILD_COLOR }} aria-hidden="true" />
          releases {__BUILD_SHA__}
        </span>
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

      {visible.length === 0 && <p className={styles.empty}>No releases for {serviceId}.</p>}

      {groupByDay(visible).map(({ day, releases: dayReleases }) => (
        <div key={day} className={styles.day}>
          <h3>
            {dayFormat.format(new Date(day))} <span>{weekdayFormat.format(new Date(day))}</span>
          </h3>
          <ul className={styles.list}>
            {dayReleases.map((release) => {
              const open = release.id === openId;
              return (
                <li key={release.id}>
                  <button
                    type="button"
                    className={styles.row}
                    aria-expanded={open}
                    onClick={() => setOpenId(open ? undefined : release.id)}
                  >
                    <time dateTime={release.releasedAt} title="UTC">
                      {timeFormat.format(new Date(release.releasedAt))}
                    </time>
                    <strong>
                      {release.serviceId} {release.version}
                    </strong>
                    <span className={styles.summary}>{release.summary}</span>
                    <span className={styles.author}>{release.author}</span>
                    <span className={styles.status} data-status={release.status}>
                      {STATUS_LABEL[release.status]}
                    </span>
                  </button>
                  {open && (
                    <ul className={styles.detail}>
                      {release.changes.map((change) => (
                        <li key={change}>{change}</li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </section>
  );
}

export default App;
