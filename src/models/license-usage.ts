import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entitlementUsageSchema, type EntitlementUsage } from "./entitlement-usage.js";

export type LicenseUsage = {
  /** License entitlement usages. */
  entitlementUsages?: EntitlementUsage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseUsageSchema: Schema<LicenseUsage> = s.object<LicenseUsage>(
  {
    entitlementUsages: s.optional(s.array(s.lazy(() => entitlementUsageSchema))),
    _keysMap: {
      entitlementUsages: "EntitlementUsages",
    },
  },
  { additionalProperties: s.json() },
);
