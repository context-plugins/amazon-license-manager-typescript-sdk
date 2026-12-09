import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteToken = {
  AwsLicenseManagerDeleteToken: "AWSLicenseManager.DeleteToken",
} as const;
export type XAmzTargetDeleteToken =
  | (typeof XAmzTargetDeleteToken)[keyof typeof XAmzTargetDeleteToken]
  | (string & {});

export const xAmzTargetDeleteTokenSchema: EnumSchema<XAmzTargetDeleteToken> =
  s.enumOf<XAmzTargetDeleteToken>(XAmzTargetDeleteToken);
