import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteGrant = {
  AwsLicenseManagerDeleteGrant: "AWSLicenseManager.DeleteGrant",
} as const;
export type XAmzTargetDeleteGrant =
  | (typeof XAmzTargetDeleteGrant)[keyof typeof XAmzTargetDeleteGrant]
  | (string & {});

export const xAmzTargetDeleteGrantSchema: EnumSchema<XAmzTargetDeleteGrant> =
  s.enumOf<XAmzTargetDeleteGrant>(XAmzTargetDeleteGrant);
