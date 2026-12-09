import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLicenseAssetGroups = {
  AwsLicenseManagerListLicenseAssetGroups: "AWSLicenseManager.ListLicenseAssetGroups",
} as const;
export type XAmzTargetListLicenseAssetGroups =
  | (typeof XAmzTargetListLicenseAssetGroups)[keyof typeof XAmzTargetListLicenseAssetGroups]
  | (string & {});

export const xAmzTargetListLicenseAssetGroupsSchema: EnumSchema<XAmzTargetListLicenseAssetGroups> =
  s.enumOf<XAmzTargetListLicenseAssetGroups>(XAmzTargetListLicenseAssetGroups);
