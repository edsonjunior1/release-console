/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { groupByDay } from './groupByDay.ts';
import type { Release } from '../types/release';

const release = (id: string, releasedAt: string): Release => ({
  id,
  releasedAt,
  serviceId: 'payments',
  version: '1.0.0',
  status: 'deployed',
  author: 'team',
  summary: '',
  changes: [],
});

test('groups releases of the same day and keeps their order', () => {
  const days = groupByDay([
    release('c', '2026-03-02T08:00:00Z'),
    release('b', '2026-03-01T23:59:00Z'),
    release('a', '2026-03-01T00:00:00Z'),
  ]);

  assert.deepEqual(
    days.map(({ day, releases }) => [day, releases.map((item) => item.id)]),
    [
      ['2026-03-02', ['c']],
      ['2026-03-01', ['b', 'a']],
    ],
  );
});

test('returns no days without releases', () => {
  assert.deepEqual(groupByDay([]), []);
});
