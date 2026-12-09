import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CheckInLicenseRequest = {
  /** License consumption token. */
  licenseConsumptionToken: string;
  /** License beneficiary. */
  beneficiary?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const checkInLicenseRequestSchema: Schema<CheckInLicenseRequest> = s.object<CheckInLicenseRequest>(
  {
    licenseConsumptionToken: s.string(),
    beneficiary: s.optional(s.string()),
    _keysMap: {
      licenseConsumptionToken: "LicenseConsumptionToken",
      beneficiary: "Beneficiary",
    },
  },
  { additionalProperties: s.json() },
);
