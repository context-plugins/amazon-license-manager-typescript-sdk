import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLicenseAssetRulesets = {
  AwsLicenseManagerListLicenseAssetRulesets: "AWSLicenseManager.ListLicenseAssetRulesets",
} as const;
export type XAmzTargetListLicenseAssetRulesets =
  | (typeof XAmzTargetListLicenseAssetRulesets)[keyof typeof XAmzTargetListLicenseAssetRulesets]
  | (string & {});

export const xAmzTargetListLicenseAssetRulesetsSchema: EnumSchema<XAmzTargetListLicenseAssetRulesets> =
  s.enumOf<XAmzTargetListLicenseAssetRulesets>(XAmzTargetListLicenseAssetRulesets);
