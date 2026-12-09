import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsLicenseManagerOperationsApi = {
  AwsLicenseManagerCheckInLicense: "AWSLicenseManager.CheckInLicense",
} as const;
export type XAmzTargetAwsLicenseManagerOperationsApi =
  | (typeof XAmzTargetAwsLicenseManagerOperationsApi)[keyof typeof XAmzTargetAwsLicenseManagerOperationsApi]
  | (string & {});

export const xAmzTargetAwsLicenseManagerOperationsApiSchema: EnumSchema<XAmzTargetAwsLicenseManagerOperationsApi> =
  s.enumOf<XAmzTargetAwsLicenseManagerOperationsApi>(XAmzTargetAwsLicenseManagerOperationsApi);
