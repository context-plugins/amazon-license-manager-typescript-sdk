import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTokens = {
  AwsLicenseManagerListTokens: "AWSLicenseManager.ListTokens",
} as const;
export type XAmzTargetListTokens =
  | (typeof XAmzTargetListTokens)[keyof typeof XAmzTargetListTokens]
  | (string & {});

export const xAmzTargetListTokensSchema: EnumSchema<XAmzTargetListTokens> =
  s.enumOf<XAmzTargetListTokens>(XAmzTargetListTokens);
