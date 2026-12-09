import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceRuleStatementSchema, type InstanceRuleStatement } from "./instance-rule-statement.js";
import {
  licenseConfigurationRuleStatementSchema,
  type LicenseConfigurationRuleStatement,
} from "./license-configuration-rule-statement.js";
import { licenseRuleStatementSchema, type LicenseRuleStatement } from "./license-rule-statement.js";

export type RuleStatement = {
  licenseConfigurationRuleStatement?: LicenseConfigurationRuleStatement;
  licenseRuleStatement?: LicenseRuleStatement;
  instanceRuleStatement?: InstanceRuleStatement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleStatementSchema: Schema<RuleStatement> = s.object<RuleStatement>(
  {
    licenseConfigurationRuleStatement: s.optional(s.lazy(() => licenseConfigurationRuleStatementSchema)),
    licenseRuleStatement: s.optional(s.lazy(() => licenseRuleStatementSchema)),
    instanceRuleStatement: s.optional(s.lazy(() => instanceRuleStatementSchema)),
    _keysMap: {
      licenseConfigurationRuleStatement: "LicenseConfigurationRuleStatement",
      licenseRuleStatement: "LicenseRuleStatement",
      instanceRuleStatement: "InstanceRuleStatement",
    },
  },
  { additionalProperties: s.json() },
);
