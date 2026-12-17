import type { HealthStatus, ServiceHealth } from '../types/health';

const SEVERITY: Record<HealthStatus, number> = { down: 0, degraded: 1, operational: 2 };

/** Problems first: they are what someone opens the panel for. */
export function sortBySeverity(services: readonly ServiceHealth[]): ServiceHealth[] {
  return [...services].sort((a, b) => SEVERITY[a.status] - SEVERITY[b.status]);
}
