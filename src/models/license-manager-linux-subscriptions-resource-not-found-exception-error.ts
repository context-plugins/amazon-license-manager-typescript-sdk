import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LicenseManagerLinuxSubscriptionsResourceNotFoundExceptionError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseManagerLinuxSubscriptionsResourceNotFoundExceptionErrorSchema: Schema<LicenseManagerLinuxSubscriptionsResourceNotFoundExceptionError> =
  s.object<LicenseManagerLinuxSubscriptionsResourceNotFoundExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
