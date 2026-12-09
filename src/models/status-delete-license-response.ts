import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** License status. */
export const StatusDeleteLicenseResponse = {
  PendingDelete: "PENDING_DELETE",
  Deleted: "DELETED",
} as const;
export type StatusDeleteLicenseResponse =
  | (typeof StatusDeleteLicenseResponse)[keyof typeof StatusDeleteLicenseResponse]
  | (string & {});

export const statusDeleteLicenseResponseSchema: EnumSchema<StatusDeleteLicenseResponse> =
  s.enumOf<StatusDeleteLicenseResponse>(StatusDeleteLicenseResponse);
