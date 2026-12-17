import type { ServiceId } from '@release-console/contracts';
import type { Release } from '../types/release';

/** Releases of one service, or all of them, newest first. */
export function filterByService(all: readonly Release[], serviceId?: ServiceId): Release[] {
  return all
    .filter((release) => !serviceId || release.serviceId === serviceId)
    .sort((a, b) => b.releasedAt.localeCompare(a.releasedAt));
}
