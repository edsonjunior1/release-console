import type { ServiceId } from '@release-console/contracts';

export type ReleaseStatus = 'deployed' | 'in-progress' | 'rolled-back';

export interface Release {
  id: string;
  serviceId: ServiceId;
  version: string;
  status: ReleaseStatus;
  /** ISO 8601, UTC. */
  releasedAt: string;
  author: string;
  summary: string;
  changes: string[];
}
