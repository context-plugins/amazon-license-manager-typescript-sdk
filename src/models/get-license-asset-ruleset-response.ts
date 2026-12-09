import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseAssetRulesetSchema, type LicenseAssetRuleset } from "./license-asset-ruleset.js";

export type GetLicenseAssetRulesetResponse = {
  licenseAssetRuleset: LicenseAssetRuleset;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLicenseAssetRulesetResponseSchema: Schema<GetLicenseAssetRulesetResponse> =
  s.object<GetLicenseAssetRulesetResponse>(
    {
      licenseAssetRuleset: licenseAssetRulesetSchema,
      _keysMap: {
        licenseAssetRuleset: "LicenseAssetRuleset",
      },
    },
    { additionalProperties: s.json() },
  );
