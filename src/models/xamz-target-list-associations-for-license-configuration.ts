import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAssociationsForLicenseConfiguration = {
  AwsLicenseManagerListAssociationsForLicenseConfiguration:
    "AWSLicenseManager.ListAssociationsForLicenseConfiguration",
} as const;
export type XAmzTargetListAssociationsForLicenseConfiguration =
  | (typeof XAmzTargetListAssociationsForLicenseConfiguration)[keyof typeof XAmzTargetListAssociationsForLicenseConfiguration]
  | (string & {});

export const xAmzTargetListAssociationsForLicenseConfigurationSchema: EnumSchema<XAmzTargetListAssociationsForLicenseConfiguration> =
  s.enumOf<XAmzTargetListAssociationsForLicenseConfiguration>(
    XAmzTargetListAssociationsForLicenseConfiguration,
  );
