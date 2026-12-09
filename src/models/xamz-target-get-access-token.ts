import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAccessToken = {
  AwsLicenseManagerGetAccessToken: "AWSLicenseManager.GetAccessToken",
} as const;
export type XAmzTargetGetAccessToken =
  | (typeof XAmzTargetGetAccessToken)[keyof typeof XAmzTargetGetAccessToken]
  | (string & {});

export const xAmzTargetGetAccessTokenSchema: EnumSchema<XAmzTargetGetAccessToken> =
  s.enumOf<XAmzTargetGetAccessToken>(XAmzTargetGetAccessToken);
