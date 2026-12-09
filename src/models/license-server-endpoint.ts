import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseServerSchema, type LicenseServer } from "./license-server.js";
import { serverEndpointSchema, type ServerEndpoint } from "./server-endpoint.js";

export type LicenseServerEndpoint = {
  /**
   * The Amazon Resource Name (ARN) of the identity provider that's associated with the RDS license
   * server endpoint.
   */
  identityProviderArn?: string;
  /** The type of license server. */
  serverType?: string;
  serverEndpoint?: ServerEndpoint;
  /** The message associated with the provisioning status, if there is one. */
  statusMessage?: string;
  /** The ID of the license server endpoint. */
  licenseServerEndpointId?: string;
  /** The ARN of the ServerEndpoint resource for the RDS license server. */
  licenseServerEndpointArn?: string;
  /** The current state of the provisioning process for the RDS license server endpoint */
  licenseServerEndpointProvisioningStatus?: string;
  /**
   * An array of LicenseServer resources that represent the license servers that are accessed
   * through this endpoint.
   */
  licenseServers?: LicenseServer[];
  /** The timestamp when License Manager created the license server endpoint. */
  creationTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseServerEndpointSchema: Schema<LicenseServerEndpoint> = s.object<LicenseServerEndpoint>(
  {
    identityProviderArn: s.optional(s.string()),
    serverType: s.optional(s.string()),
    serverEndpoint: s.optional(s.lazy(() => serverEndpointSchema)),
    statusMessage: s.optional(s.string()),
    licenseServerEndpointId: s.optional(s.string()),
    licenseServerEndpointArn: s.optional(s.string()),
    licenseServerEndpointProvisioningStatus: s.optional(s.string()),
    licenseServers: s.optional(s.array(s.lazy(() => licenseServerSchema))),
    creationTime: s.optional(s.string()),
    _keysMap: {
      identityProviderArn: "IdentityProviderArn",
      serverType: "ServerType",
      serverEndpoint: "ServerEndpoint",
      statusMessage: "StatusMessage",
      licenseServerEndpointId: "LicenseServerEndpointId",
      licenseServerEndpointArn: "LicenseServerEndpointArn",
      licenseServerEndpointProvisioningStatus: "LicenseServerEndpointProvisioningStatus",
      licenseServers: "LicenseServers",
      creationTime: "CreationTime",
    },
  },
  { additionalProperties: s.json() },
);
