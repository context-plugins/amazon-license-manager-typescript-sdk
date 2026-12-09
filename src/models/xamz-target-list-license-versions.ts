import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLicenseVersions = {
  AwsLicenseManagerListLicenseVersions: "AWSLicenseManager.ListLicenseVersions",
} as const;
export type XAmzTargetListLicenseVersions =
  | (typeof XAmzTargetListLicenseVersions)[keyof typeof XAmzTargetListLicenseVersions]
  | (string & {});

export const xAmzTargetListLicenseVersionsSchema: EnumSchema<XAmzTargetListLicenseVersions> =
  s.enumOf<XAmzTargetListLicenseVersions>(XAmzTargetListLicenseVersions);
