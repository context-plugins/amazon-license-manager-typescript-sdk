import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLicenseConfigurations = {
  AwsLicenseManagerListLicenseConfigurations: "AWSLicenseManager.ListLicenseConfigurations",
} as const;
export type XAmzTargetListLicenseConfigurations =
  | (typeof XAmzTargetListLicenseConfigurations)[keyof typeof XAmzTargetListLicenseConfigurations]
  | (string & {});

export const xAmzTargetListLicenseConfigurationsSchema: EnumSchema<XAmzTargetListLicenseConfigurations> =
  s.enumOf<XAmzTargetListLicenseConfigurations>(XAmzTargetListLicenseConfigurations);
