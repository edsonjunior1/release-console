import { StatusLabel } from '@release-console/ui/StatusLabel';
import type { Release } from '../types/release';
import { formatTime } from '../utils/formatDate';
import { STATUS_INFO } from '../utils/statusInfo';
import styles from './ReleaseItem.module.css';

interface ReleaseItemProps {
  release: Release;
  open: boolean;
  onToggle: () => void;
}

export function ReleaseItem({ release, open, onToggle }: ReleaseItemProps) {
  const { label, tone } = STATUS_INFO[release.status];

  return (
    <li>
      <button type="button" className={styles.row} aria-expanded={open} onClick={onToggle}>
        <time dateTime={release.releasedAt} title="UTC">
          {formatTime(release.releasedAt)}
        </time>
        <strong>
          {release.serviceId} {release.version}
        </strong>
        <span className={styles.summary}>{release.summary}</span>
        <span className={styles.author}>{release.author}</span>
        <StatusLabel tone={tone}>{label}</StatusLabel>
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
}
