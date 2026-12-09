import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAssetsForLicenseAssetGroup = {
  AwsLicenseManagerListAssetsForLicenseAssetGroup: "AWSLicenseManager.ListAssetsForLicenseAssetGroup",
} as const;
export type XAmzTargetListAssetsForLicenseAssetGroup =
  | (typeof XAmzTargetListAssetsForLicenseAssetGroup)[keyof typeof XAmzTargetListAssetsForLicenseAssetGroup]
  | (string & {});

export const xAmzTargetListAssetsForLicenseAssetGroupSchema: EnumSchema<XAmzTargetListAssetsForLicenseAssetGroup> =
  s.enumOf<XAmzTargetListAssetsForLicenseAssetGroup>(XAmzTargetListAssetsForLicenseAssetGroup);
