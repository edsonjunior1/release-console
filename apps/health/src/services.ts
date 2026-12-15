import type { ServiceId } from '@release-console/contracts';

export type HealthStatus = 'operational' | 'degraded' | 'down';

export interface ServiceHealth {
  serviceId: ServiceId;
  status: HealthStatus;
  latencyMs: number;
  errorRatePercent: number;
  uptimePercent: number;
}

/** Mocked data. */
export const services: ServiceHealth[] = [
  { serviceId: 'catalog', status: 'operational', latencyMs: 92, errorRatePercent: 0.1, uptimePercent: 99.98 },
  { serviceId: 'checkout', status: 'operational', latencyMs: 148, errorRatePercent: 0.3, uptimePercent: 99.95 },
  { serviceId: 'notifications', status: 'down', latencyMs: 0, errorRatePercent: 100, uptimePercent: 98.7 },
  { serviceId: 'payments', status: 'degraded', latencyMs: 870, errorRatePercent: 2.4, uptimePercent: 99.41 },
];
