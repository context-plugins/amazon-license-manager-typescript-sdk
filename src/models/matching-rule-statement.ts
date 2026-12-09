import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MatchingRuleStatement = {
  /**
   * Key to match. The following keys and are supported when the RuleStatement type is Instance:
   * Platform - The name of the platform. Logical operators are EQUALS and NOT_EQUALS.
   * EC2BillingProduct - The billing product code. Logical operators are EQUALS and NOT_EQUALS.
   * Possible values are: windows-server-enterprise | windows-byol | rhel | rhel-byol |
   * rhel-high-availability | ubuntu-pro | suse-linux | sql-server-standard | sql-server-enterprise.
   * MarketPlaceProductCode - The Marketplace product code. Logical operators are EQUALS and
   * NOT_EQUALS. AMIId - The ID of the AMI. Logical operators are EQUALS
   */
  keyToMatch: string;
  /** Constraint. */
  constraint: string;
  /** Value to match. */
  valueToMatch: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchingRuleStatementSchema: Schema<MatchingRuleStatement> = s.object<MatchingRuleStatement>(
  {
    keyToMatch: s.string(),
    constraint: s.string(),
    valueToMatch: s.array(s.string()),
    _keysMap: {
      keyToMatch: "KeyToMatch",
      constraint: "Constraint",
      valueToMatch: "ValueToMatch",
    },
  },
  { additionalProperties: s.json() },
);
