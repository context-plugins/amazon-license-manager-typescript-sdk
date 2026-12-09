import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRejectGrant = {
  AwsLicenseManagerRejectGrant: "AWSLicenseManager.RejectGrant",
} as const;
export type XAmzTargetRejectGrant =
  | (typeof XAmzTargetRejectGrant)[keyof typeof XAmzTargetRejectGrant]
  | (string & {});

export const xAmzTargetRejectGrantSchema: EnumSchema<XAmzTargetRejectGrant> =
  s.enumOf<XAmzTargetRejectGrant>(XAmzTargetRejectGrant);
