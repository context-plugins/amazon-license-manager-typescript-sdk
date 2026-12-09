import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAwsLicenseManagerIdentityProviderApi: (subPath: string) => UrlTemplate;
  secondary: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://license-manager.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAwsLicenseManagerIdentityProviderApi: {
    baseUrl: s.of(
      s.defaulted(s.string(), "https://license-manager-user-subscriptions.{region}.amazonaws.com"),
    ),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  secondary: {
    baseUrl: s.of(
      s.defaulted(s.string(), "https://license-manager-linux-subscriptions.{region}.amazonaws.com"),
    ),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAwsLicenseManagerIdentityProviderApi: resolveBaseUrl(
      defaultAwsLicenseManagerIdentityProviderApiServer(options),
    ),
    secondary: resolveBaseUrl(secondaryServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAwsLicenseManagerIdentityProviderApi: (subPath) => ({
      baseUrl: base.defaultAwsLicenseManagerIdentityProviderApi,
      subPath,
    }),
    secondary: (subPath) => ({ baseUrl: base.secondary, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function defaultAwsLicenseManagerIdentityProviderApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAwsLicenseManagerIdentityProviderApi.baseUrl.decode(
      options.serverOptions?.defaultAwsLicenseManagerIdentityProviderApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAwsLicenseManagerIdentityProviderApi.region.decode(
        options.serverOptions?.defaultAwsLicenseManagerIdentityProviderApi?.region,
      ),
    },
  };
}

function secondaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.secondary.baseUrl.decode(options.serverOptions?.secondary?.baseUrl),
    variables: { region: serverSchemas.secondary.region.decode(options.serverOptions?.secondary?.region) },
  };
}
