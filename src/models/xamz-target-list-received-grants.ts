import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListReceivedGrants = {
  AwsLicenseManagerListReceivedGrants: "AWSLicenseManager.ListReceivedGrants",
} as const;
export type XAmzTargetListReceivedGrants =
  | (typeof XAmzTargetListReceivedGrants)[keyof typeof XAmzTargetListReceivedGrants]
  | (string & {});

export const xAmzTargetListReceivedGrantsSchema: EnumSchema<XAmzTargetListReceivedGrants> =
  s.enumOf<XAmzTargetListReceivedGrants>(XAmzTargetListReceivedGrants);
