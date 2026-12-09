import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateLicenseVersion = {
  AwsLicenseManagerCreateLicenseVersion: "AWSLicenseManager.CreateLicenseVersion",
} as const;
export type XAmzTargetCreateLicenseVersion =
  | (typeof XAmzTargetCreateLicenseVersion)[keyof typeof XAmzTargetCreateLicenseVersion]
  | (string & {});

export const xAmzTargetCreateLicenseVersionSchema: EnumSchema<XAmzTargetCreateLicenseVersion> =
  s.enumOf<XAmzTargetCreateLicenseVersion>(XAmzTargetCreateLicenseVersion);
