import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleStatementSchema, type RuleStatement } from "./rule-statement.js";

export type LicenseAssetRule = {
  ruleStatement: RuleStatement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseAssetRuleSchema: Schema<LicenseAssetRule> = s.object<LicenseAssetRule>(
  {
    ruleStatement: ruleStatementSchema,
    _keysMap: {
      ruleStatement: "RuleStatement",
    },
  },
  { additionalProperties: s.json() },
);
