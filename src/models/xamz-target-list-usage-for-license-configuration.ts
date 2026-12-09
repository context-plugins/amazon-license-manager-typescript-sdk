import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListUsageForLicenseConfiguration = {
  AwsLicenseManagerListUsageForLicenseConfiguration: "AWSLicenseManager.ListUsageForLicenseConfiguration",
} as const;
export type XAmzTargetListUsageForLicenseConfiguration =
  | (typeof XAmzTargetListUsageForLicenseConfiguration)[keyof typeof XAmzTargetListUsageForLicenseConfiguration]
  | (string & {});

export const xAmzTargetListUsageForLicenseConfigurationSchema: EnumSchema<XAmzTargetListUsageForLicenseConfiguration> =
  s.enumOf<XAmzTargetListUsageForLicenseConfiguration>(XAmzTargetListUsageForLicenseConfiguration);
