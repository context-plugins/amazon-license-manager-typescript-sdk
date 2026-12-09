import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateGrantVersion = {
  AwsLicenseManagerCreateGrantVersion: "AWSLicenseManager.CreateGrantVersion",
} as const;
export type XAmzTargetCreateGrantVersion =
  | (typeof XAmzTargetCreateGrantVersion)[keyof typeof XAmzTargetCreateGrantVersion]
  | (string & {});

export const xAmzTargetCreateGrantVersionSchema: EnumSchema<XAmzTargetCreateGrantVersion> =
  s.enumOf<XAmzTargetCreateGrantVersion>(XAmzTargetCreateGrantVersion);
