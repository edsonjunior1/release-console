import { useState } from 'react';
import type { ReleasesProps, ServiceId } from '@release-console/contracts';
import { Panel } from '@release-console/ui/Panel';
import { ReleaseDay } from './components/ReleaseDay';
import { ReleaseItem } from './components/ReleaseItem';
import { ServiceFilter } from './components/ServiceFilter';
import { StatusSummary } from './components/StatusSummary';
import { releases } from './data/releases';
import { filterByService } from './utils/filterByService';
import { groupByDay } from './utils/groupByDay';
import styles from './App.module.css';

const SERVICES = [...new Set(releases.map((release) => release.serviceId))].sort();

// Exposed by the federation plugin as 'releases/App'.
export function App({ selectedServiceId, onSelectService }: ReleasesProps) {
  const [localServiceId, setLocalServiceId] = useState<ServiceId>();
  const [openId, setOpenId] = useState<string>();

  // Controlled by the host when it passes a handler, standalone otherwise.
  const serviceId = onSelectService ? selectedServiceId : localServiceId;
  const selectService = onSelectService ?? setLocalServiceId;
  const visible = filterByService(releases, serviceId);

  return (
    <Panel app="releases" sha={__BUILD_SHA__} title={`Releases (${visible.length})`}>
      <StatusSummary releases={visible} />
      <ServiceFilter services={SERVICES} selected={serviceId} onSelect={selectService} />
      {visible.length === 0 && <p className={styles.empty}>No releases for {serviceId}.</p>}
      {groupByDay(visible).map(({ day, releases: dayReleases }) => (
        <ReleaseDay key={day} day={day}>
          {dayReleases.map((release) => (
            <ReleaseItem
              key={release.id}
              release={release}
              open={release.id === openId}
              onToggle={() => setOpenId(release.id === openId ? undefined : release.id)}
            />
          ))}
        </ReleaseDay>
      ))}
    </Panel>
  );
}

export default App;
