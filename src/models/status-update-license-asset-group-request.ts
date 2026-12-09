import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** License asset group status. The possible values are ACTIVE | DISABLED. */
export const StatusUpdateLicenseAssetGroupRequest = {
  Active: "ACTIVE",
  Disabled: "DISABLED",
  Deleted: "DELETED",
} as const;
export type StatusUpdateLicenseAssetGroupRequest =
  | (typeof StatusUpdateLicenseAssetGroupRequest)[keyof typeof StatusUpdateLicenseAssetGroupRequest]
  | (string & {});

export const statusUpdateLicenseAssetGroupRequestSchema: EnumSchema<StatusUpdateLicenseAssetGroupRequest> =
  s.enumOf<StatusUpdateLicenseAssetGroupRequest>(StatusUpdateLicenseAssetGroupRequest);
