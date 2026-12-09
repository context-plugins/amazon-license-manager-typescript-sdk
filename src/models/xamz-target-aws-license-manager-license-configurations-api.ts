import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsLicenseManagerLicenseConfigurationsApi = {
  AwsLicenseManagerCreateLicenseConfiguration: "AWSLicenseManager.CreateLicenseConfiguration",
} as const;
export type XAmzTargetAwsLicenseManagerLicenseConfigurationsApi =
  | (typeof XAmzTargetAwsLicenseManagerLicenseConfigurationsApi)[keyof typeof XAmzTargetAwsLicenseManagerLicenseConfigurationsApi]
  | (string & {});

export const xAmzTargetAwsLicenseManagerLicenseConfigurationsApiSchema: EnumSchema<XAmzTargetAwsLicenseManagerLicenseConfigurationsApi> =
  s.enumOf<XAmzTargetAwsLicenseManagerLicenseConfigurationsApi>(
    XAmzTargetAwsLicenseManagerLicenseConfigurationsApi,
  );
