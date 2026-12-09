import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { GrantApi } from "./resources/grant-api.js";
import { IdentityProviderApi } from "./resources/identity-provider-api.js";
import { LicenseApi } from "./resources/license-api.js";
import { LicenseAssetGroupApi } from "./resources/license-asset-group-api.js";
import { LicenseAssetRulesetApi } from "./resources/license-asset-ruleset-api.js";
import { LicenseConfigurations } from "./resources/license-configurations.js";
import { LicenseConversionTaskApi } from "./resources/license-conversion-task-api.js";
import { LicenseManagerReportGenerator } from "./resources/license-manager-report-generator.js";
import { LicenseServerApi } from "./resources/license-server-api.js";
import { Operations } from "./resources/operations.js";
import { SubscriptionApi } from "./resources/subscription-api.js";
import { Token } from "./resources/token.js";
import { User } from "./resources/user.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS License Manager. 5 operation(s).
 */
export class AmazonLicenseManagerClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #grantApi?: GrantApi;
  #identityProviderApi?: IdentityProviderApi;
  #licenseApi?: LicenseApi;
  #licenseAssetGroupApi?: LicenseAssetGroupApi;
  #licenseAssetRulesetApi?: LicenseAssetRulesetApi;
  #licenseConfigurations?: LicenseConfigurations;
  #licenseConversionTaskApi?: LicenseConversionTaskApi;
  #licenseManagerReportGenerator?: LicenseManagerReportGenerator;
  #licenseServerApi?: LicenseServerApi;
  #operations?: Operations;
  #subscriptionApi?: SubscriptionApi;
  #token?: Token;
  #user?: User;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_LICENSE_MANAGER_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonLicenseManagerClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get grantApi(): GrantApi {
    return (this.#grantApi ??= new GrantApi(this.#rawClient, this.#servers, this.#auth));
  }

  get identityProviderApi(): IdentityProviderApi {
    return (this.#identityProviderApi ??= new IdentityProviderApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get licenseApi(): LicenseApi {
    return (this.#licenseApi ??= new LicenseApi(this.#rawClient, this.#servers, this.#auth));
  }

  get licenseAssetGroupApi(): LicenseAssetGroupApi {
    return (this.#licenseAssetGroupApi ??= new LicenseAssetGroupApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get licenseAssetRulesetApi(): LicenseAssetRulesetApi {
    return (this.#licenseAssetRulesetApi ??= new LicenseAssetRulesetApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get licenseConfigurations(): LicenseConfigurations {
    return (this.#licenseConfigurations ??= new LicenseConfigurations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get licenseConversionTaskApi(): LicenseConversionTaskApi {
    return (this.#licenseConversionTaskApi ??= new LicenseConversionTaskApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get licenseManagerReportGenerator(): LicenseManagerReportGenerator {
    return (this.#licenseManagerReportGenerator ??= new LicenseManagerReportGenerator(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get licenseServerApi(): LicenseServerApi {
    return (this.#licenseServerApi ??= new LicenseServerApi(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get subscriptionApi(): SubscriptionApi {
    return (this.#subscriptionApi ??= new SubscriptionApi(this.#rawClient, this.#servers, this.#auth));
  }

  get token(): Token {
    return (this.#token ??= new Token(this.#rawClient, this.#servers, this.#auth));
  }

  get user(): User {
    return (this.#user ??= new User(this.#rawClient, this.#servers, this.#auth));
  }
}
