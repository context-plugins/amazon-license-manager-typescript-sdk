import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { andRuleStatementSchema, type AndRuleStatement } from "./and-rule-statement.js";
import { matchingRuleStatementSchema, type MatchingRuleStatement } from "./matching-rule-statement.js";
import { orRuleStatementSchema, type OrRuleStatement } from "./or-rule-statement.js";

export type LicenseConfigurationRuleStatement = {
  andRuleStatement?: AndRuleStatement;
  orRuleStatement?: OrRuleStatement;
  matchingRuleStatement?: MatchingRuleStatement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseConfigurationRuleStatementSchema: Schema<LicenseConfigurationRuleStatement> =
  s.object<LicenseConfigurationRuleStatement>(
    {
      andRuleStatement: s.optional(s.lazy(() => andRuleStatementSchema)),
      orRuleStatement: s.optional(s.lazy(() => orRuleStatementSchema)),
      matchingRuleStatement: s.optional(s.lazy(() => matchingRuleStatementSchema)),
      _keysMap: {
        andRuleStatement: "AndRuleStatement",
        orRuleStatement: "OrRuleStatement",
        matchingRuleStatement: "MatchingRuleStatement",
      },
    },
    { additionalProperties: s.json() },
  );
