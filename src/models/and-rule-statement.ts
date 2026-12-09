import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchingRuleStatementSchema, type MatchingRuleStatement } from "./matching-rule-statement.js";
import { scriptRuleStatementSchema, type ScriptRuleStatement } from "./script-rule-statement.js";

export type AndRuleStatement = {
  /** Matching rule statements. */
  matchingRuleStatements?: MatchingRuleStatement[];
  /** Script rule statements. */
  scriptRuleStatements?: ScriptRuleStatement[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const andRuleStatementSchema: Schema<AndRuleStatement> = s.object<AndRuleStatement>(
  {
    matchingRuleStatements: s.optional(s.array(s.lazy(() => matchingRuleStatementSchema))),
    scriptRuleStatements: s.optional(s.array(s.lazy(() => scriptRuleStatementSchema))),
    _keysMap: {
      matchingRuleStatements: "MatchingRuleStatements",
      scriptRuleStatements: "ScriptRuleStatements",
    },
  },
  { additionalProperties: s.json() },
);
