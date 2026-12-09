import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScriptRuleStatement = {
  /** Key name to match against in the script rule evaluation. */
  keyToMatch: string;
  /** Script code used to evaluate the rule condition. */
  script: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scriptRuleStatementSchema: Schema<ScriptRuleStatement> = s.object<ScriptRuleStatement>(
  {
    keyToMatch: s.string(),
    script: s.string(),
    _keysMap: {
      keyToMatch: "KeyToMatch",
      script: "Script",
    },
  },
  { additionalProperties: s.json() },
);
