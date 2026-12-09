import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Granted license status. */
export const StatusGrantedLicense = {
  Available: "AVAILABLE",
  PendingAvailable: "PENDING_AVAILABLE",
  Deactivated: "DEACTIVATED",
  Suspended: "SUSPENDED",
  Expired: "EXPIRED",
  PendingDelete: "PENDING_DELETE",
  Deleted: "DELETED",
} as const;
export type StatusGrantedLicense =
  | (typeof StatusGrantedLicense)[keyof typeof StatusGrantedLicense]
  | (string & {});

export const statusGrantedLicenseSchema: EnumSchema<StatusGrantedLicense> =
  s.enumOf<StatusGrantedLicense>(StatusGrantedLicense);
