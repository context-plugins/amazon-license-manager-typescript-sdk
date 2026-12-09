import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseUsageSchema, type LicenseUsage } from "./license-usage.js";

export type GetLicenseUsageResponse = {
  licenseUsage?: LicenseUsage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLicenseUsageResponseSchema: Schema<GetLicenseUsageResponse> =
  s.object<GetLicenseUsageResponse>(
    {
      licenseUsage: s.optional(s.lazy(() => licenseUsageSchema)),
      _keysMap: {
        licenseUsage: "LicenseUsage",
      },
    },
    { additionalProperties: s.json() },
  );
