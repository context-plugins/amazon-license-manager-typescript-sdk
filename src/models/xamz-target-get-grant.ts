import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetGrant = {
  AwsLicenseManagerGetGrant: "AWSLicenseManager.GetGrant",
} as const;
export type XAmzTargetGetGrant = (typeof XAmzTargetGetGrant)[keyof typeof XAmzTargetGetGrant] | (string & {});

export const xAmzTargetGetGrantSchema: EnumSchema<XAmzTargetGetGrant> =
  s.enumOf<XAmzTargetGetGrant>(XAmzTargetGetGrant);
