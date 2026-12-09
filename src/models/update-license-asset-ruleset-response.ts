import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateLicenseAssetRulesetResponse = {
  /** Amazon Resource Name (ARN) of the license asset ruleset. */
  licenseAssetRulesetArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLicenseAssetRulesetResponseSchema: Schema<UpdateLicenseAssetRulesetResponse> =
  s.object<UpdateLicenseAssetRulesetResponse>(
    {
      licenseAssetRulesetArn: s.string(),
      _keysMap: {
        licenseAssetRulesetArn: "LicenseAssetRulesetArn",
      },
    },
    { additionalProperties: s.json() },
  );
