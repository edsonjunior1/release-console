import type { Release, ReleaseStatus } from '../types/release';

const ORDER: readonly ReleaseStatus[] = ['deployed', 'in-progress', 'rolled-back'];

/** Counts releases per status, in a fixed order, without the statuses that have none. */
export function countByStatus(releases: readonly Release[]): { status: ReleaseStatus; count: number }[] {
  return ORDER.map((status) => ({
    status,
    count: releases.filter((release) => release.status === status).length,
  })).filter(({ count }) => count > 0);
}
