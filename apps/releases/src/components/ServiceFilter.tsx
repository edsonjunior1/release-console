import type { ServiceId } from '@release-console/contracts';
import styles from './ServiceFilter.module.css';

interface ServiceFilterProps {
  services: readonly ServiceId[];
  /** `undefined` means every service. */
  selected: ServiceId | undefined;
  onSelect: (serviceId: ServiceId | undefined) => void;
}

export function ServiceFilter({ services, selected, onSelect }: ServiceFilterProps) {
  return (
    <div className={styles.filter} role="group" aria-label="Filter by service">
      {[undefined, ...services].map((id) => (
        <button key={id ?? 'all'} type="button" aria-pressed={selected === id} onClick={() => onSelect(id)}>
          {id ?? 'all'}
        </button>
      ))}
    </div>
  );
}
