import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteLicenseAssetGroup = {
  AwsLicenseManagerDeleteLicenseAssetGroup: "AWSLicenseManager.DeleteLicenseAssetGroup",
} as const;
export type XAmzTargetDeleteLicenseAssetGroup =
  | (typeof XAmzTargetDeleteLicenseAssetGroup)[keyof typeof XAmzTargetDeleteLicenseAssetGroup]
  | (string & {});

export const xAmzTargetDeleteLicenseAssetGroupSchema: EnumSchema<XAmzTargetDeleteLicenseAssetGroup> =
  s.enumOf<XAmzTargetDeleteLicenseAssetGroup>(XAmzTargetDeleteLicenseAssetGroup);
