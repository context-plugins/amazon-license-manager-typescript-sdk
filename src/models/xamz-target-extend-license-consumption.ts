import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetExtendLicenseConsumption = {
  AwsLicenseManagerExtendLicenseConsumption: "AWSLicenseManager.ExtendLicenseConsumption",
} as const;
export type XAmzTargetExtendLicenseConsumption =
  | (typeof XAmzTargetExtendLicenseConsumption)[keyof typeof XAmzTargetExtendLicenseConsumption]
  | (string & {});

export const xAmzTargetExtendLicenseConsumptionSchema: EnumSchema<XAmzTargetExtendLicenseConsumption> =
  s.enumOf<XAmzTargetExtendLicenseConsumption>(XAmzTargetExtendLicenseConsumption);
