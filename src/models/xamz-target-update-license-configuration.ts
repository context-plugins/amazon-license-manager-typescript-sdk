import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateLicenseConfiguration = {
  AwsLicenseManagerUpdateLicenseConfiguration: "AWSLicenseManager.UpdateLicenseConfiguration",
} as const;
export type XAmzTargetUpdateLicenseConfiguration =
  | (typeof XAmzTargetUpdateLicenseConfiguration)[keyof typeof XAmzTargetUpdateLicenseConfiguration]
  | (string & {});

export const xAmzTargetUpdateLicenseConfigurationSchema: EnumSchema<XAmzTargetUpdateLicenseConfiguration> =
  s.enumOf<XAmzTargetUpdateLicenseConfiguration>(XAmzTargetUpdateLicenseConfiguration);
