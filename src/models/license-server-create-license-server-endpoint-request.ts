import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseServerSettingsSchema, type LicenseServerSettings } from "./license-server-settings.js";

export type LicenseServerCreateLicenseServerEndpointRequest = {
  /**
   * The Amazon Resource Name (ARN) that identifies the IdentityProvider resource that contains
   * details about a registered identity provider. In the case of Active Directory, that can be a
   * self-managed Active Directory or an Amazon Web Services Managed Active Directory that contains
   * user identity details.
   */
  identityProviderArn: string;
  licenseServerSettings: LicenseServerSettings;
  /** The tags that apply for the license server endpoint. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseServerCreateLicenseServerEndpointRequestSchema: Schema<LicenseServerCreateLicenseServerEndpointRequest> =
  s.object<LicenseServerCreateLicenseServerEndpointRequest>(
    {
      identityProviderArn: s.string(),
      licenseServerSettings: licenseServerSettingsSchema,
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        identityProviderArn: "IdentityProviderArn",
        licenseServerSettings: "LicenseServerSettings",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
