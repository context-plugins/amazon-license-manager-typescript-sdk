import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLicenseAssetRulesetResponse = {
  /** Amazon Resource Name (ARN) of the license asset ruleset. */
  licenseAssetRulesetArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLicenseAssetRulesetResponseSchema: Schema<CreateLicenseAssetRulesetResponse> =
  s.object<CreateLicenseAssetRulesetResponse>(
    {
      licenseAssetRulesetArn: s.string(),
      _keysMap: {
        licenseAssetRulesetArn: "LicenseAssetRulesetArn",
      },
    },
    { additionalProperties: s.json() },
  );
