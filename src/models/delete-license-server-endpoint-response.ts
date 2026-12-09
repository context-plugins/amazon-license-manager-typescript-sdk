import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseServerEndpointSchema, type LicenseServerEndpoint } from "./license-server-endpoint.js";

export type DeleteLicenseServerEndpointResponse = {
  licenseServerEndpoint?: LicenseServerEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLicenseServerEndpointResponseSchema: Schema<DeleteLicenseServerEndpointResponse> =
  s.object<DeleteLicenseServerEndpointResponse>(
    {
      licenseServerEndpoint: s.optional(s.lazy(() => licenseServerEndpointSchema)),
      _keysMap: {
        licenseServerEndpoint: "LicenseServerEndpoint",
      },
    },
    { additionalProperties: s.json() },
  );
