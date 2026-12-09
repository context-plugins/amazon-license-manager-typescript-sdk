import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLicenses = {
  AwsLicenseManagerListLicenses: "AWSLicenseManager.ListLicenses",
} as const;
export type XAmzTargetListLicenses =
  | (typeof XAmzTargetListLicenses)[keyof typeof XAmzTargetListLicenses]
  | (string & {});

export const xAmzTargetListLicensesSchema: EnumSchema<XAmzTargetListLicenses> =
  s.enumOf<XAmzTargetListLicenses>(XAmzTargetListLicenses);
