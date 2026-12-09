import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateGrant = {
  AwsLicenseManagerCreateGrant: "AWSLicenseManager.CreateGrant",
} as const;
export type XAmzTargetCreateGrant =
  | (typeof XAmzTargetCreateGrant)[keyof typeof XAmzTargetCreateGrant]
  | (string & {});

export const xAmzTargetCreateGrantSchema: EnumSchema<XAmzTargetCreateGrant> =
  s.enumOf<XAmzTargetCreateGrant>(XAmzTargetCreateGrant);
