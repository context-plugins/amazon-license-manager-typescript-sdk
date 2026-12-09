import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseServerEndpointSchema, type LicenseServerEndpoint } from "./license-server-endpoint.js";

export type ListLicenseServerEndpointsResponse = {
  /**
   * An array of LicenseServerEndpoint resources that contain detailed information about the RDS
   * License Servers that meet the request criteria.
   */
  licenseServerEndpoints?: LicenseServerEndpoint[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLicenseServerEndpointsResponseSchema: Schema<ListLicenseServerEndpointsResponse> =
  s.object<ListLicenseServerEndpointsResponse>(
    {
      licenseServerEndpoints: s.optional(s.array(s.lazy(() => licenseServerEndpointSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        licenseServerEndpoints: "LicenseServerEndpoints",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
