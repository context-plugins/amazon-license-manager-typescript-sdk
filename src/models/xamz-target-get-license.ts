import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLicense = {
  AwsLicenseManagerGetLicense: "AWSLicenseManager.GetLicense",
} as const;
export type XAmzTargetGetLicense =
  | (typeof XAmzTargetGetLicense)[keyof typeof XAmzTargetGetLicense]
  | (string & {});

export const xAmzTargetGetLicenseSchema: EnumSchema<XAmzTargetGetLicense> =
  s.enumOf<XAmzTargetGetLicense>(XAmzTargetGetLicense);
