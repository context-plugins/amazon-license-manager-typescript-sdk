import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LicenseServerDeleteLicenseServerEndpointRequest = {
  /**
   * The Amazon Resource Name (ARN) that identifies the LicenseServerEndpoint resource to delete.
   */
  licenseServerEndpointArn: string;
  /** The type of License Server that the delete request refers to. */
  serverType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseServerDeleteLicenseServerEndpointRequestSchema: Schema<LicenseServerDeleteLicenseServerEndpointRequest> =
  s.object<LicenseServerDeleteLicenseServerEndpointRequest>(
    {
      licenseServerEndpointArn: s.string(),
      serverType: s.string(),
      _keysMap: {
        licenseServerEndpointArn: "LicenseServerEndpointArn",
        serverType: "ServerType",
      },
    },
    { additionalProperties: s.json() },
  );
