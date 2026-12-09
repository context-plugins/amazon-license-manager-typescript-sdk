import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LicenseManagerUserSubscriptionsResourceNotFoundExceptionError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseManagerUserSubscriptionsResourceNotFoundExceptionErrorSchema: Schema<LicenseManagerUserSubscriptionsResourceNotFoundExceptionError> =
  s.object<LicenseManagerUserSubscriptionsResourceNotFoundExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
