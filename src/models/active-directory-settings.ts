import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { credentialsProviderSchema, type CredentialsProvider } from "./credentials-provider.js";
import { domainNetworkSettingsSchema, type DomainNetworkSettings } from "./domain-network-settings.js";

export type ActiveDirectorySettings = {
  /** The domain name for the Active Directory. */
  domainName?: string;
  /** A list of domain IPv4 addresses that are used for the Active Directory. */
  domainIpv4List?: string[];
  /** A list of domain IPv6 addresses that are used for the Active Directory. */
  domainIpv6List?: string[];
  /** Exactly one member is set. */
  domainCredentialsProvider?: CredentialsProvider;
  domainNetworkSettings?: DomainNetworkSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activeDirectorySettingsSchema: Schema<ActiveDirectorySettings> =
  s.object<ActiveDirectorySettings>(
    {
      domainName: s.optional(s.string()),
      domainIpv4List: s.optional(s.array(s.string())),
      domainIpv6List: s.optional(s.array(s.string())),
      domainCredentialsProvider: s.optional(s.lazy(() => credentialsProviderSchema)),
      domainNetworkSettings: s.optional(s.lazy(() => domainNetworkSettingsSchema)),
      _keysMap: {
        domainName: "DomainName",
        domainIpv4List: "DomainIpv4List",
        domainIpv6List: "DomainIpv6List",
        domainCredentialsProvider: "DomainCredentialsProvider",
        domainNetworkSettings: "DomainNetworkSettings",
      },
    },
    { additionalProperties: s.json() },
  );
