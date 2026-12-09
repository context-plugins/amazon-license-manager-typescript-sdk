import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** License status. */
export const StatusAwsLicenseManagerLicenseApi = {
  Available: "AVAILABLE",
  PendingAvailable: "PENDING_AVAILABLE",
  Deactivated: "DEACTIVATED",
  Suspended: "SUSPENDED",
  Expired: "EXPIRED",
  PendingDelete: "PENDING_DELETE",
  Deleted: "DELETED",
} as const;
export type StatusAwsLicenseManagerLicenseApi =
  | (typeof StatusAwsLicenseManagerLicenseApi)[keyof typeof StatusAwsLicenseManagerLicenseApi]
  | (string & {});

export const statusAwsLicenseManagerLicenseApiSchema: EnumSchema<StatusAwsLicenseManagerLicenseApi> =
  s.enumOf<StatusAwsLicenseManagerLicenseApi>(StatusAwsLicenseManagerLicenseApi);
