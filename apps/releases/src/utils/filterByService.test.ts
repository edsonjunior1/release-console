/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { filterByService } from './filterByService.ts';
import type { Release } from '../types/release';

const release = (id: string, serviceId: string, releasedAt: string): Release => ({
  id,
  serviceId,
  releasedAt,
  version: '1.0.0',
  status: 'deployed',
  author: 'team',
  summary: '',
  changes: [],
});

const all = [
  release('old-payments', 'payments', '2026-01-01T00:00:00Z'),
  release('checkout', 'checkout', '2026-02-01T00:00:00Z'),
  release('new-payments', 'payments', '2026-03-01T00:00:00Z'),
];
const ids = (list: Release[]) => list.map((item) => item.id);

test('without a service, returns every release, newest first', () => {
  assert.deepEqual(ids(filterByService(all)), ['new-payments', 'checkout', 'old-payments']);
});

test('with a service, returns only its releases', () => {
  assert.deepEqual(ids(filterByService(all, 'payments')), ['new-payments', 'old-payments']);
});

test('returns nothing for an unknown service', () => {
  assert.deepEqual(filterByService(all, 'unknown'), []);
});

test('does not reorder the input', () => {
  filterByService(all);
  assert.deepEqual(ids(all), ['old-payments', 'checkout', 'new-payments']);
});
