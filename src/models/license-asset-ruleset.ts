import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseAssetRuleSchema, type LicenseAssetRule } from "./license-asset-rule.js";

export type LicenseAssetRuleset = {
  /** License asset ruleset name. */
  name: string;
  /** License asset ruleset description. */
  description?: string;
  /** License asset rules. */
  rules: LicenseAssetRule[];
  /** Amazon Resource Name (ARN) of the license asset ruleset. */
  licenseAssetRulesetArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseAssetRulesetSchema: Schema<LicenseAssetRuleset> = s.object<LicenseAssetRuleset>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    rules: s.array(s.lazy(() => licenseAssetRuleSchema)),
    licenseAssetRulesetArn: s.string(),
    _keysMap: {
      name: "Name",
      description: "Description",
      rules: "Rules",
      licenseAssetRulesetArn: "LicenseAssetRulesetArn",
    },
  },
  { additionalProperties: s.json() },
);
