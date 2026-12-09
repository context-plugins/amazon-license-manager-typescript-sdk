import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LicenseServer = {
  /** The current state of the provisioning process for the RDS license server. */
  provisioningStatus?: string;
  /** The health status of the RDS license server. */
  healthStatus?: string;
  /** A list of domain IPv4 addresses that are used for the RDS license server. */
  ipv4Address?: string;
  /** A list of domain IPv6 addresses that are used for the RDS license server. */
  ipv6Address?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseServerSchema: Schema<LicenseServer> = s.object<LicenseServer>(
  {
    provisioningStatus: s.optional(s.string()),
    healthStatus: s.optional(s.string()),
    ipv4Address: s.optional(s.string()),
    ipv6Address: s.optional(s.string()),
    _keysMap: {
      provisioningStatus: "ProvisioningStatus",
      healthStatus: "HealthStatus",
      ipv4Address: "Ipv4Address",
      ipv6Address: "Ipv6Address",
    },
  },
  { additionalProperties: s.json() },
);
