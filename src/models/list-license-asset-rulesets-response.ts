import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseAssetRulesetSchema, type LicenseAssetRuleset } from "./license-asset-ruleset.js";

export type ListLicenseAssetRulesetsResponse = {
  /** License asset rulesets. */
  licenseAssetRulesets?: LicenseAssetRuleset[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLicenseAssetRulesetsResponseSchema: Schema<ListLicenseAssetRulesetsResponse> =
  s.object<ListLicenseAssetRulesetsResponse>(
    {
      licenseAssetRulesets: s.optional(s.array(s.lazy(() => licenseAssetRulesetSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        licenseAssetRulesets: "LicenseAssetRulesets",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
