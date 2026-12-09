import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLicenseConfiguration = {
  AwsLicenseManagerGetLicenseConfiguration: "AWSLicenseManager.GetLicenseConfiguration",
} as const;
export type XAmzTargetGetLicenseConfiguration =
  | (typeof XAmzTargetGetLicenseConfiguration)[keyof typeof XAmzTargetGetLicenseConfiguration]
  | (string & {});

export const xAmzTargetGetLicenseConfigurationSchema: EnumSchema<XAmzTargetGetLicenseConfiguration> =
  s.enumOf<XAmzTargetGetLicenseConfiguration>(XAmzTargetGetLicenseConfiguration);
