import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteLicenseAssetRuleset = {
  AwsLicenseManagerDeleteLicenseAssetRuleset: "AWSLicenseManager.DeleteLicenseAssetRuleset",
} as const;
export type XAmzTargetDeleteLicenseAssetRuleset =
  | (typeof XAmzTargetDeleteLicenseAssetRuleset)[keyof typeof XAmzTargetDeleteLicenseAssetRuleset]
  | (string & {});

export const xAmzTargetDeleteLicenseAssetRulesetSchema: EnumSchema<XAmzTargetDeleteLicenseAssetRuleset> =
  s.enumOf<XAmzTargetDeleteLicenseAssetRuleset>(XAmzTargetDeleteLicenseAssetRuleset);
