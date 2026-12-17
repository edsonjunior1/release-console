import type { Release } from '../types/release';

export interface ReleaseDay {
  /** YYYY-MM-DD, in UTC. */
  day: string;
  releases: Release[];
}

/** Groups releases by UTC day, keeping the order they come in. */
export function groupByDay(all: readonly Release[]): ReleaseDay[] {
  const days = new Map<string, Release[]>();
  for (const release of all) {
    const day = release.releasedAt.slice(0, 10);
    days.set(day, [...(days.get(day) ?? []), release]);
  }
  return Array.from(days, ([day, releases]) => ({ day, releases }));
}
