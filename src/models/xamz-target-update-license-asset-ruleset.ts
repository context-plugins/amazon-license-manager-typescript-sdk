import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateLicenseAssetRuleset = {
  AwsLicenseManagerUpdateLicenseAssetRuleset: "AWSLicenseManager.UpdateLicenseAssetRuleset",
} as const;
export type XAmzTargetUpdateLicenseAssetRuleset =
  | (typeof XAmzTargetUpdateLicenseAssetRuleset)[keyof typeof XAmzTargetUpdateLicenseAssetRuleset]
  | (string & {});

export const xAmzTargetUpdateLicenseAssetRulesetSchema: EnumSchema<XAmzTargetUpdateLicenseAssetRuleset> =
  s.enumOf<XAmzTargetUpdateLicenseAssetRuleset>(XAmzTargetUpdateLicenseAssetRuleset);
