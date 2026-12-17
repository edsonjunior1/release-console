import type { StatusTone } from '@release-console/ui/StatusLabel';
import type { ReleaseStatus } from '../types/release';

export const STATUS_INFO: Record<ReleaseStatus, { label: string; tone: StatusTone }> = {
  deployed: { label: 'Deployed', tone: 'ok' },
  'in-progress': { label: 'In progress', tone: 'warn' },
  'rolled-back': { label: 'Rolled back', tone: 'bad' },
};
