import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsLicenseManagerLicenseAssetRulesetApi = {
  AwsLicenseManagerCreateLicenseAssetRuleset: "AWSLicenseManager.CreateLicenseAssetRuleset",
} as const;
export type XAmzTargetAwsLicenseManagerLicenseAssetRulesetApi =
  | (typeof XAmzTargetAwsLicenseManagerLicenseAssetRulesetApi)[keyof typeof XAmzTargetAwsLicenseManagerLicenseAssetRulesetApi]
  | (string & {});

export const xAmzTargetAwsLicenseManagerLicenseAssetRulesetApiSchema: EnumSchema<XAmzTargetAwsLicenseManagerLicenseAssetRulesetApi> =
  s.enumOf<XAmzTargetAwsLicenseManagerLicenseAssetRulesetApi>(
    XAmzTargetAwsLicenseManagerLicenseAssetRulesetApi,
  );
