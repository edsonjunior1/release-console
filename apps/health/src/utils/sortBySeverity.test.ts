/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { HealthStatus, ServiceHealth } from '../types/health';
import { sortBySeverity } from './sortBySeverity.ts';

const service = (serviceId: string, status: HealthStatus): ServiceHealth => ({
  serviceId,
  status,
  latencyMs: 100,
  uptimePercent: 100,
  days: [],
});

test('puts services that are down first, then degraded ones', () => {
  const sorted = sortBySeverity([
    service('a', 'operational'),
    service('b', 'degraded'),
    service('c', 'down'),
    service('d', 'operational'),
  ]);

  assert.deepEqual(
    sorted.map((item) => item.serviceId),
    ['c', 'b', 'a', 'd'],
  );
});
