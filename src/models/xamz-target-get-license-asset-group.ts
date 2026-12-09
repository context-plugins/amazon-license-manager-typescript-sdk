import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLicenseAssetGroup = {
  AwsLicenseManagerGetLicenseAssetGroup: "AWSLicenseManager.GetLicenseAssetGroup",
} as const;
export type XAmzTargetGetLicenseAssetGroup =
  | (typeof XAmzTargetGetLicenseAssetGroup)[keyof typeof XAmzTargetGetLicenseAssetGroup]
  | (string & {});

export const xAmzTargetGetLicenseAssetGroupSchema: EnumSchema<XAmzTargetGetLicenseAssetGroup> =
  s.enumOf<XAmzTargetGetLicenseAssetGroup>(XAmzTargetGetLicenseAssetGroup);
