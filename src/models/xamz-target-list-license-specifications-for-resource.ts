import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLicenseSpecificationsForResource = {
  AwsLicenseManagerListLicenseSpecificationsForResource:
    "AWSLicenseManager.ListLicenseSpecificationsForResource",
} as const;
export type XAmzTargetListLicenseSpecificationsForResource =
  | (typeof XAmzTargetListLicenseSpecificationsForResource)[keyof typeof XAmzTargetListLicenseSpecificationsForResource]
  | (string & {});

export const xAmzTargetListLicenseSpecificationsForResourceSchema: EnumSchema<XAmzTargetListLicenseSpecificationsForResource> =
  s.enumOf<XAmzTargetListLicenseSpecificationsForResource>(XAmzTargetListLicenseSpecificationsForResource);
