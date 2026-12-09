import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExtendLicenseConsumptionResponse = {
  /** License consumption token. */
  licenseConsumptionToken?: string;
  /** Date and time at which the license consumption expires. */
  expiration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extendLicenseConsumptionResponseSchema: Schema<ExtendLicenseConsumptionResponse> =
  s.object<ExtendLicenseConsumptionResponse>(
    {
      licenseConsumptionToken: s.optional(s.string()),
      expiration: s.optional(s.string()),
      _keysMap: {
        licenseConsumptionToken: "LicenseConsumptionToken",
        expiration: "Expiration",
      },
    },
    { additionalProperties: s.json() },
  );
