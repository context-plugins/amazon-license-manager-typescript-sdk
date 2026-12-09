import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionSchema, type Condition } from "./condition.js";

export type InventoryFilter = {
  /** Name of the filter. */
  name: string;
  /** Condition of the filter. */
  condition: Condition;
  /** Value of the filter. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inventoryFilterSchema: Schema<InventoryFilter> = s.object<InventoryFilter>(
  {
    name: s.string(),
    condition: conditionSchema,
    value: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      condition: "Condition",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
