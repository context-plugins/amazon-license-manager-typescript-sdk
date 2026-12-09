import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DatetimeRange = {
  /** Start of the time range. */
  begin: string;
  /** End of the time range. */
  end?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datetimeRangeSchema: Schema<DatetimeRange> = s.object<DatetimeRange>(
  {
    begin: s.string(),
    end: s.optional(s.string()),
    _keysMap: {
      begin: "Begin",
      end: "End",
    },
  },
  { additionalProperties: s.json() },
);
