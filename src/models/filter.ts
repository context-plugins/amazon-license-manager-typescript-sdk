import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Filter = {
  /** Name of the filter. Filter names are case-sensitive. */
  name?: string;
  /**
   * The value of the filter, which is case-sensitive. You can only specify one value for the
   * filter.
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSchema: Schema<Filter> = s.object<Filter>(
  {
    name: s.optional(s.string()),
    values: s.optional(s.array(s.string())),
    _keysMap: {
      name: "Name",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
