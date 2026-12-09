import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExtendLicenseConsumptionRequest = {
  /** License consumption token. */
  licenseConsumptionToken: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request. Provides an error response if you do not have the required permissions.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extendLicenseConsumptionRequestSchema: Schema<ExtendLicenseConsumptionRequest> =
  s.object<ExtendLicenseConsumptionRequest>(
    {
      licenseConsumptionToken: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        licenseConsumptionToken: "LicenseConsumptionToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
