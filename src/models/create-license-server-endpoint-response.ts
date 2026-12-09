import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLicenseServerEndpointResponse = {
  /** The Amazon Resource Name (ARN) of the identity provider specified in the request. */
  identityProviderArn?: string;
  /** The ARN of the LicenseServerEndpoint resource. */
  licenseServerEndpointArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLicenseServerEndpointResponseSchema: Schema<CreateLicenseServerEndpointResponse> =
  s.object<CreateLicenseServerEndpointResponse>(
    {
      identityProviderArn: s.optional(s.string()),
      licenseServerEndpointArn: s.optional(s.string()),
      _keysMap: {
        identityProviderArn: "IdentityProviderArn",
        licenseServerEndpointArn: "LicenseServerEndpointArn",
      },
    },
    { additionalProperties: s.json() },
  );
