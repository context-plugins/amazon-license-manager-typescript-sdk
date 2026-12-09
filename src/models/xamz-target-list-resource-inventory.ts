import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListResourceInventory = {
  AwsLicenseManagerListResourceInventory: "AWSLicenseManager.ListResourceInventory",
} as const;
export type XAmzTargetListResourceInventory =
  | (typeof XAmzTargetListResourceInventory)[keyof typeof XAmzTargetListResourceInventory]
  | (string & {});

export const xAmzTargetListResourceInventorySchema: EnumSchema<XAmzTargetListResourceInventory> =
  s.enumOf<XAmzTargetListResourceInventory>(XAmzTargetListResourceInventory);
