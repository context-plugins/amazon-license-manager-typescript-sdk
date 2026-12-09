import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLicenseUsage = {
  AwsLicenseManagerGetLicenseUsage: "AWSLicenseManager.GetLicenseUsage",
} as const;
export type XAmzTargetGetLicenseUsage =
  | (typeof XAmzTargetGetLicenseUsage)[keyof typeof XAmzTargetGetLicenseUsage]
  | (string & {});

export const xAmzTargetGetLicenseUsageSchema: EnumSchema<XAmzTargetGetLicenseUsage> =
  s.enumOf<XAmzTargetGetLicenseUsage>(XAmzTargetGetLicenseUsage);
