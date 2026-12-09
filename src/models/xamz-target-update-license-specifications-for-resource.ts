import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateLicenseSpecificationsForResource = {
  AwsLicenseManagerUpdateLicenseSpecificationsForResource:
    "AWSLicenseManager.UpdateLicenseSpecificationsForResource",
} as const;
export type XAmzTargetUpdateLicenseSpecificationsForResource =
  | (typeof XAmzTargetUpdateLicenseSpecificationsForResource)[keyof typeof XAmzTargetUpdateLicenseSpecificationsForResource]
  | (string & {});

export const xAmzTargetUpdateLicenseSpecificationsForResourceSchema: EnumSchema<XAmzTargetUpdateLicenseSpecificationsForResource> =
  s.enumOf<XAmzTargetUpdateLicenseSpecificationsForResource>(
    XAmzTargetUpdateLicenseSpecificationsForResource,
  );
