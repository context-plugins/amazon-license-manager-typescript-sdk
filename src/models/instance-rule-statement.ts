import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { andRuleStatementSchema, type AndRuleStatement } from "./and-rule-statement.js";
import { matchingRuleStatementSchema, type MatchingRuleStatement } from "./matching-rule-statement.js";
import { orRuleStatementSchema, type OrRuleStatement } from "./or-rule-statement.js";
import { scriptRuleStatementSchema, type ScriptRuleStatement } from "./script-rule-statement.js";

export type InstanceRuleStatement = {
  andRuleStatement?: AndRuleStatement;
  orRuleStatement?: OrRuleStatement;
  matchingRuleStatement?: MatchingRuleStatement;
  scriptRuleStatement?: ScriptRuleStatement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceRuleStatementSchema: Schema<InstanceRuleStatement> = s.object<InstanceRuleStatement>(
  {
    andRuleStatement: s.optional(s.lazy(() => andRuleStatementSchema)),
    orRuleStatement: s.optional(s.lazy(() => orRuleStatementSchema)),
    matchingRuleStatement: s.optional(s.lazy(() => matchingRuleStatementSchema)),
    scriptRuleStatement: s.optional(s.lazy(() => scriptRuleStatementSchema)),
    _keysMap: {
      andRuleStatement: "AndRuleStatement",
      orRuleStatement: "OrRuleStatement",
      matchingRuleStatement: "MatchingRuleStatement",
      scriptRuleStatement: "ScriptRuleStatement",
    },
  },
  { additionalProperties: s.json() },
);
