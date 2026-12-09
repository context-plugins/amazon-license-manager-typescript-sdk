import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteLicenseConfiguration = {
  AwsLicenseManagerDeleteLicenseConfiguration: "AWSLicenseManager.DeleteLicenseConfiguration",
} as const;
export type XAmzTargetDeleteLicenseConfiguration =
  | (typeof XAmzTargetDeleteLicenseConfiguration)[keyof typeof XAmzTargetDeleteLicenseConfiguration]
  | (string & {});

export const xAmzTargetDeleteLicenseConfigurationSchema: EnumSchema<XAmzTargetDeleteLicenseConfiguration> =
  s.enumOf<XAmzTargetDeleteLicenseConfiguration>(XAmzTargetDeleteLicenseConfiguration);
