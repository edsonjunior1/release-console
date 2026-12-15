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

/** Mocked data. */
export const releases: Release[] = [
  {
    id: 'checkout-4.12.0',
    serviceId: 'checkout',
    version: '4.12.0',
    status: 'deployed',
    releasedAt: '2026-12-14T16:40:00Z',
    author: 'Checkout team',
    summary: 'Saved addresses in the payment step',
    changes: ['Reuse the last shipping address', 'Validate postal codes as you type'],
  },
  {
    id: 'payments-2.8.1',
    serviceId: 'payments',
    version: '2.8.1',
    status: 'rolled-back',
    releasedAt: '2026-12-14T11:05:00Z',
    author: 'Payments team',
    summary: 'Retry policy for card authorisation',
    changes: ['Retry timeouts twice', 'Rolled back after duplicate authorisations'],
  },
  {
    id: 'catalog-7.3.0',
    serviceId: 'catalog',
    version: '7.3.0',
    status: 'in-progress',
    releasedAt: '2026-12-15T09:20:00Z',
    author: 'Catalog team',
    summary: 'Faster category pages',
    changes: ['Cache category trees', 'Lazy-load product images'],
  },
  {
    id: 'notifications-1.9.2',
    serviceId: 'notifications',
    version: '1.9.2',
    status: 'deployed',
    releasedAt: '2026-12-13T18:00:00Z',
    author: 'Messaging team',
    summary: 'Quiet hours for push messages',
    changes: ['Respect the recipient time zone'],
  },
  {
    id: 'payments-2.8.0',
    serviceId: 'payments',
    version: '2.8.0',
    status: 'deployed',
    releasedAt: '2026-12-11T14:30:00Z',
    author: 'Payments team',
    summary: 'Refunds in partial amounts',
    changes: ['Partial refunds API', 'Refund history on the order page'],
  },
  {
    id: 'checkout-4.11.3',
    serviceId: 'checkout',
    version: '4.11.3',
    status: 'deployed',
    releasedAt: '2026-12-10T10:15:00Z',
    author: 'Checkout team',
    summary: 'Fix rounding in discount totals',
    changes: ['Round once, after summing the line items'],
  },
];
