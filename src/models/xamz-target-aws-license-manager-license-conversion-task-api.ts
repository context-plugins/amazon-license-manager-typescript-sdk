import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsLicenseManagerLicenseConversionTaskApi = {
  AwsLicenseManagerCreateLicenseConversionTaskForResource:
    "AWSLicenseManager.CreateLicenseConversionTaskForResource",
} as const;
export type XAmzTargetAwsLicenseManagerLicenseConversionTaskApi =
  | (typeof XAmzTargetAwsLicenseManagerLicenseConversionTaskApi)[keyof typeof XAmzTargetAwsLicenseManagerLicenseConversionTaskApi]
  | (string & {});

export const xAmzTargetAwsLicenseManagerLicenseConversionTaskApiSchema: EnumSchema<XAmzTargetAwsLicenseManagerLicenseConversionTaskApi> =
  s.enumOf<XAmzTargetAwsLicenseManagerLicenseConversionTaskApi>(
    XAmzTargetAwsLicenseManagerLicenseConversionTaskApi,
  );
