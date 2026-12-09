import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegionStatus = {
  /** Status value for the region. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regionStatusSchema: Schema<RegionStatus> = s.object<RegionStatus>(
  {
    status: s.optional(s.string()),
    _keysMap: {
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
