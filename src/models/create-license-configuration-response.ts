import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLicenseConfigurationResponse = {
  /** Amazon Resource Name (ARN) of the license configuration. */
  licenseConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLicenseConfigurationResponseSchema: Schema<CreateLicenseConfigurationResponse> =
  s.object<CreateLicenseConfigurationResponse>(
    {
      licenseConfigurationArn: s.optional(s.string()),
      _keysMap: {
        licenseConfigurationArn: "LicenseConfigurationArn",
      },
    },
    { additionalProperties: s.json() },
  );
