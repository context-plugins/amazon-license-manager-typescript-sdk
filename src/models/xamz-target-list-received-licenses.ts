import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListReceivedLicenses = {
  AwsLicenseManagerListReceivedLicenses: "AWSLicenseManager.ListReceivedLicenses",
} as const;
export type XAmzTargetListReceivedLicenses =
  | (typeof XAmzTargetListReceivedLicenses)[keyof typeof XAmzTargetListReceivedLicenses]
  | (string & {});

export const xAmzTargetListReceivedLicensesSchema: EnumSchema<XAmzTargetListReceivedLicenses> =
  s.enumOf<XAmzTargetListReceivedLicenses>(XAmzTargetListReceivedLicenses);
