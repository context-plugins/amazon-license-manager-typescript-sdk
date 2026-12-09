import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** License asset group status. */
export const StatusAwsLicenseManagerLicenseAssetGroupApi = {
  Active: "ACTIVE",
  Disabled: "DISABLED",
  Deleted: "DELETED",
} as const;
export type StatusAwsLicenseManagerLicenseAssetGroupApi =
  | (typeof StatusAwsLicenseManagerLicenseAssetGroupApi)[keyof typeof StatusAwsLicenseManagerLicenseAssetGroupApi]
  | (string & {});

export const statusAwsLicenseManagerLicenseAssetGroupApiSchema: EnumSchema<StatusAwsLicenseManagerLicenseAssetGroupApi> =
  s.enumOf<StatusAwsLicenseManagerLicenseAssetGroupApi>(StatusAwsLicenseManagerLicenseAssetGroupApi);
