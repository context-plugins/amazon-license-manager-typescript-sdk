import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LicenseManagerUserSubscriptionsFilter = {
  /** The name of an attribute to use as a filter. */
  attribute?: string;
  /** The type of search (For example, eq, geq, leq) */
  operation?: string;
  /** Value of the filter. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseManagerUserSubscriptionsFilterSchema: Schema<LicenseManagerUserSubscriptionsFilter> =
  s.object<LicenseManagerUserSubscriptionsFilter>(
    {
      attribute: s.optional(s.string()),
      operation: s.optional(s.string()),
      value: s.optional(s.string()),
      _keysMap: {
        attribute: "Attribute",
        operation: "Operation",
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
