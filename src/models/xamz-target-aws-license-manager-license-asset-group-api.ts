import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsLicenseManagerLicenseAssetGroupApi = {
  AwsLicenseManagerCreateLicenseAssetGroup: "AWSLicenseManager.CreateLicenseAssetGroup",
} as const;
export type XAmzTargetAwsLicenseManagerLicenseAssetGroupApi =
  | (typeof XAmzTargetAwsLicenseManagerLicenseAssetGroupApi)[keyof typeof XAmzTargetAwsLicenseManagerLicenseAssetGroupApi]
  | (string & {});

export const xAmzTargetAwsLicenseManagerLicenseAssetGroupApiSchema: EnumSchema<XAmzTargetAwsLicenseManagerLicenseAssetGroupApi> =
  s.enumOf<XAmzTargetAwsLicenseManagerLicenseAssetGroupApi>(XAmzTargetAwsLicenseManagerLicenseAssetGroupApi);
