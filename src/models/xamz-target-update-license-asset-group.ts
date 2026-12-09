import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateLicenseAssetGroup = {
  AwsLicenseManagerUpdateLicenseAssetGroup: "AWSLicenseManager.UpdateLicenseAssetGroup",
} as const;
export type XAmzTargetUpdateLicenseAssetGroup =
  | (typeof XAmzTargetUpdateLicenseAssetGroup)[keyof typeof XAmzTargetUpdateLicenseAssetGroup]
  | (string & {});

export const xAmzTargetUpdateLicenseAssetGroupSchema: EnumSchema<XAmzTargetUpdateLicenseAssetGroup> =
  s.enumOf<XAmzTargetUpdateLicenseAssetGroup>(XAmzTargetUpdateLicenseAssetGroup);
