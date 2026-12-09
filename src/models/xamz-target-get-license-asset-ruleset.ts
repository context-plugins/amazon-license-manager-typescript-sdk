import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLicenseAssetRuleset = {
  AwsLicenseManagerGetLicenseAssetRuleset: "AWSLicenseManager.GetLicenseAssetRuleset",
} as const;
export type XAmzTargetGetLicenseAssetRuleset =
  | (typeof XAmzTargetGetLicenseAssetRuleset)[keyof typeof XAmzTargetGetLicenseAssetRuleset]
  | (string & {});

export const xAmzTargetGetLicenseAssetRulesetSchema: EnumSchema<XAmzTargetGetLicenseAssetRuleset> =
  s.enumOf<XAmzTargetGetLicenseAssetRuleset>(XAmzTargetGetLicenseAssetRuleset);
