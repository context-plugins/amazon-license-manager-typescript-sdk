import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** License status. */
export const StatusAvailable = {
  Available: "AVAILABLE",
  PendingAvailable: "PENDING_AVAILABLE",
  Deactivated: "DEACTIVATED",
  Suspended: "SUSPENDED",
  Expired: "EXPIRED",
  PendingDelete: "PENDING_DELETE",
  Deleted: "DELETED",
} as const;
export type StatusAvailable = (typeof StatusAvailable)[keyof typeof StatusAvailable] | (string & {});

export const statusAvailableSchema: EnumSchema<StatusAvailable> = s.enumOf<StatusAvailable>(StatusAvailable);
