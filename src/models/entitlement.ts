import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitSchema, type Unit } from "./unit.js";

export type Entitlement = {
  /** Entitlement name. */
  name: string;
  /** Entitlement resource. Use only if the unit is None. */
  value?: string;
  /** Maximum entitlement count. Use if the unit is not None. */
  maxCount?: number;
  /** Indicates whether overages are allowed. */
  overage?: boolean;
  /** Entitlement unit. */
  unit: Unit;
  /** Indicates whether check-ins are allowed. */
  allowCheckIn?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entitlementSchema: Schema<Entitlement> = s.object<Entitlement>(
  {
    name: s.string(),
    value: s.optional(s.string()),
    maxCount: s.optional(s.int()),
    overage: s.optional(s.boolean()),
    unit: unitSchema,
    allowCheckIn: s.optional(s.boolean()),
    _keysMap: {
      name: "Name",
      value: "Value",
      maxCount: "MaxCount",
      overage: "Overage",
      unit: "Unit",
      allowCheckIn: "AllowCheckIn",
    },
  },
  { additionalProperties: s.json() },
);
