import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Condition of the filter. */
export const Condition = {
  Equals: "EQUALS",
  NotEquals: "NOT_EQUALS",
  BeginsWith: "BEGINS_WITH",
  Contains: "CONTAINS",
} as const;
export type Condition = (typeof Condition)[keyof typeof Condition] | (string & {});

export const conditionSchema: EnumSchema<Condition> = s.enumOf<Condition>(Condition);
