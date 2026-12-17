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

const DAYS = 30;

/** Every day is operational, except the ones given by how many days ago they were. */
const history = (exceptions: Record<number, HealthStatus>): HealthStatus[] =>
  Array.from({ length: DAYS }, (_, index) => exceptions[DAYS - 1 - index] ?? 'operational');

/** Mocked data. */
export const services: ServiceHealth[] = [
  {
    serviceId: 'catalog',
    status: 'operational',
    latencyMs: 92,
    uptimePercent: 99.98,
    days: history({ 23: 'degraded' }),
  },
  {
    serviceId: 'checkout',
    status: 'operational',
    latencyMs: 148,
    uptimePercent: 99.95,
    days: history({ 12: 'degraded' }),
  },
  {
    serviceId: 'notifications',
    status: 'down',
    latencyMs: 0,
    uptimePercent: 98.7,
    days: history({ 1: 'degraded', 0: 'down' }),
  },
  {
    serviceId: 'payments',
    status: 'degraded',
    latencyMs: 870,
    uptimePercent: 99.41,
    days: history({ 18: 'degraded', 1: 'degraded', 0: 'degraded' }),
  },
];
