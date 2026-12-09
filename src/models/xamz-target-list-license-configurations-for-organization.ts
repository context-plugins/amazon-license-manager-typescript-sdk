import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLicenseConfigurationsForOrganization = {
  AwsLicenseManagerListLicenseConfigurationsForOrganization:
    "AWSLicenseManager.ListLicenseConfigurationsForOrganization",
} as const;
export type XAmzTargetListLicenseConfigurationsForOrganization =
  | (typeof XAmzTargetListLicenseConfigurationsForOrganization)[keyof typeof XAmzTargetListLicenseConfigurationsForOrganization]
  | (string & {});

export const xAmzTargetListLicenseConfigurationsForOrganizationSchema: EnumSchema<XAmzTargetListLicenseConfigurationsForOrganization> =
  s.enumOf<XAmzTargetListLicenseConfigurationsForOrganization>(
    XAmzTargetListLicenseConfigurationsForOrganization,
  );
