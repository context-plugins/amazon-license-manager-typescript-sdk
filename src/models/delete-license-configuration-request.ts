import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLicenseConfigurationRequest = {
  /** ID of the license configuration. */
  licenseConfigurationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLicenseConfigurationRequestSchema: Schema<DeleteLicenseConfigurationRequest> =
  s.object<DeleteLicenseConfigurationRequest>(
    {
      licenseConfigurationArn: s.string(),
      _keysMap: {
        licenseConfigurationArn: "LicenseConfigurationArn",
      },
    },
    { additionalProperties: s.json() },
  );
