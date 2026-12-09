import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LicenseManagerUserSubscriptionsResourceNotFoundException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema: Schema<LicenseManagerUserSubscriptionsResourceNotFoundException> =
  s.object<LicenseManagerUserSubscriptionsResourceNotFoundException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
