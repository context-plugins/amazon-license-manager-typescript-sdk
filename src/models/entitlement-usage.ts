import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitEntitlementUsageSchema, type UnitEntitlementUsage } from "./unit-entitlement-usage.js";

export type EntitlementUsage = {
  /** Entitlement usage name. */
  name: string;
  /** Resource usage consumed. */
  consumedValue: string;
  /** Maximum entitlement usage count. */
  maxCount?: string;
  /** Entitlement usage unit. */
  unit: UnitEntitlementUsage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entitlementUsageSchema: Schema<EntitlementUsage> = s.object<EntitlementUsage>(
  {
    name: s.string(),
    consumedValue: s.string(),
    maxCount: s.optional(s.string()),
    unit: unitEntitlementUsageSchema,
    _keysMap: {
      name: "Name",
      consumedValue: "ConsumedValue",
      maxCount: "MaxCount",
      unit: "Unit",
    },
  },
  { additionalProperties: s.json() },
);
