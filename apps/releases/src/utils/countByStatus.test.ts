/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countByStatus } from './countByStatus.ts';
import type { Release, ReleaseStatus } from '../types/release';

const release = (status: ReleaseStatus): Release => ({
  id: status,
  releasedAt: '2026-03-01T00:00:00Z',
  serviceId: 'payments',
  version: '1.0.0',
  status,
  author: 'team',
  summary: '',
  changes: [],
});

test('counts each status in a fixed order and leaves out the empty ones', () => {
  assert.deepEqual(countByStatus([release('rolled-back'), release('deployed'), release('deployed')]), [
    { status: 'deployed', count: 2 },
    { status: 'rolled-back', count: 1 },
  ]);
});

test('returns nothing without releases', () => {
  assert.deepEqual(countByStatus([]), []);
});
