/**
 * The boundary between the shell and the remotes. Types only: nothing here may
 * emit JavaScript.
 *
 * Shell and remotes are deployed independently, so an old shell can load a new
 * remote and the other way round. Changes must be additive, and new props
 * optional. See docs/adr/0001-additive-contract-changes.md.
 */

export type ServiceId = string;

export interface ReleasesProps {
  /** Service to filter by. `undefined` shows every service. */
  selectedServiceId?: ServiceId;
  /** When absent, the remote keeps the selection in its own state. */
  onSelectService?: (serviceId: ServiceId | undefined) => void;
}

export interface HealthProps {
  /** Service to highlight. */
  selectedServiceId?: ServiceId;
}
