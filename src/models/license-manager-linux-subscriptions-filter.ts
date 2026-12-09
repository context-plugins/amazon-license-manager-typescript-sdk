import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LicenseManagerLinuxSubscriptionsFilter = {
  /** The type of name to filter by. */
  name?: string;
  /** One or more values for the name to filter by. */
  values?: string[];
  /** An operator for filtering results. */
  operator?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseManagerLinuxSubscriptionsFilterSchema: Schema<LicenseManagerLinuxSubscriptionsFilter> =
  s.object<LicenseManagerLinuxSubscriptionsFilter>(
    {
      name: s.optional(s.string()),
      values: s.optional(s.array(s.string())),
      operator: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        values: "Values",
        operator: "Operator",
      },
    },
    { additionalProperties: s.json() },
  );
