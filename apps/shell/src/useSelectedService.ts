import { useCallback, useEffect, useState } from 'react';
import type { ServiceId } from '@release-console/contracts';

const PARAM = 'service';
const read = (): ServiceId | undefined =>
  new URLSearchParams(window.location.search).get(PARAM) || undefined;

/**
 * The shell is the only owner of `?service=`. Remotes receive it as props,
 * because `history.pushState` does not notify anyone else of the change.
 */
export function useSelectedService() {
  const [serviceId, setServiceId] = useState(read);

  useEffect(() => {
    const sync = () => setServiceId(read());
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  const select = useCallback((next: ServiceId | undefined) => {
    const url = new URL(window.location.href);
    if (next) url.searchParams.set(PARAM, next);
    else url.searchParams.delete(PARAM);
    window.history.pushState(null, '', url);
    setServiceId(next);
  }, []);

  return [serviceId, select] as const;
}
