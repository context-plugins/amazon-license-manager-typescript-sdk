import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDistributedGrants = {
  AwsLicenseManagerListDistributedGrants: "AWSLicenseManager.ListDistributedGrants",
} as const;
export type XAmzTargetListDistributedGrants =
  | (typeof XAmzTargetListDistributedGrants)[keyof typeof XAmzTargetListDistributedGrants]
  | (string & {});

export const xAmzTargetListDistributedGrantsSchema: EnumSchema<XAmzTargetListDistributedGrants> =
  s.enumOf<XAmzTargetListDistributedGrants>(XAmzTargetListDistributedGrants);
