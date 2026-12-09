import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsLicenseManagerLicenseApi = {
  AwsLicenseManagerCreateLicense: "AWSLicenseManager.CreateLicense",
} as const;
export type XAmzTargetAwsLicenseManagerLicenseApi =
  | (typeof XAmzTargetAwsLicenseManagerLicenseApi)[keyof typeof XAmzTargetAwsLicenseManagerLicenseApi]
  | (string & {});

export const xAmzTargetAwsLicenseManagerLicenseApiSchema: EnumSchema<XAmzTargetAwsLicenseManagerLicenseApi> =
  s.enumOf<XAmzTargetAwsLicenseManagerLicenseApi>(XAmzTargetAwsLicenseManagerLicenseApi);
