import type { ServiceId } from '@release-console/contracts';

export type HealthStatus = 'operational' | 'degraded' | 'down';

export interface ServiceHealth {
  serviceId: ServiceId;
  status: HealthStatus;
  latencyMs: number;
  uptimePercent: number;
  /** Worst status of each day, oldest first. The last one is today. */
  days: HealthStatus[];
}
