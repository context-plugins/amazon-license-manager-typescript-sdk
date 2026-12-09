import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteLicense = {
  AwsLicenseManagerDeleteLicense: "AWSLicenseManager.DeleteLicense",
} as const;
export type XAmzTargetDeleteLicense =
  | (typeof XAmzTargetDeleteLicense)[keyof typeof XAmzTargetDeleteLicense]
  | (string & {});

export const xAmzTargetDeleteLicenseSchema: EnumSchema<XAmzTargetDeleteLicense> =
  s.enumOf<XAmzTargetDeleteLicense>(XAmzTargetDeleteLicense);
