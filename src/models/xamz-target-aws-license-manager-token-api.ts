import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsLicenseManagerTokenApi = {
  AwsLicenseManagerCreateToken: "AWSLicenseManager.CreateToken",
} as const;
export type XAmzTargetAwsLicenseManagerTokenApi =
  | (typeof XAmzTargetAwsLicenseManagerTokenApi)[keyof typeof XAmzTargetAwsLicenseManagerTokenApi]
  | (string & {});

export const xAmzTargetAwsLicenseManagerTokenApiSchema: EnumSchema<XAmzTargetAwsLicenseManagerTokenApi> =
  s.enumOf<XAmzTargetAwsLicenseManagerTokenApi>(XAmzTargetAwsLicenseManagerTokenApi);
