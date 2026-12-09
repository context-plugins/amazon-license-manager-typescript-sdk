import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LicenseManagerUserSubscriptionsValidationException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseManagerUserSubscriptionsValidationExceptionSchema: Schema<LicenseManagerUserSubscriptionsValidationException> =
  s.object<LicenseManagerUserSubscriptionsValidationException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
