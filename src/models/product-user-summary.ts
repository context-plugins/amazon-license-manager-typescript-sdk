import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityProviderSchema, type IdentityProvider } from "./identity-provider.js";

export type ProductUserSummary = {
  /** The user name from the identity provider for this product user. */
  username: string;
  /** The name of the user-based subscription product. */
  product: string;
  /** Exactly one member is set. */
  identityProvider: IdentityProvider;
  /** The status of a product for this user. */
  status: string;
  /** The Amazon Resource Name (ARN) for this product user. */
  productUserArn?: string;
  /** The status message for a product for this user. */
  statusMessage?: string;
  /**
   * The domain name of the Active Directory that contains the user information for the product
   * subscription.
   */
  domain?: string;
  /** The start date of a subscription. */
  subscriptionStartDate?: string;
  /** The end date of a subscription. */
  subscriptionEndDate?: string;
  /**
   * The expiration date of the license associated with this subscription, in ISO 8601 UTC format
   * (for example, 2025-03-15T00:00:00Z). This field applies only to subscriptions that use license
   * server endpoints, such as Remote Desktop Services (RDS) Subscriber Access License (SAL). It
   * returns null for products that don't use license-based subscriptions.
   */
  licenseExpirationDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productUserSummarySchema: Schema<ProductUserSummary> = s.object<ProductUserSummary>(
  {
    username: s.string(),
    product: s.string(),
    identityProvider: identityProviderSchema,
    status: s.string(),
    productUserArn: s.optional(s.string()),
    statusMessage: s.optional(s.string()),
    domain: s.optional(s.string()),
    subscriptionStartDate: s.optional(s.string()),
    subscriptionEndDate: s.optional(s.string()),
    licenseExpirationDate: s.optional(s.string()),
    _keysMap: {
      username: "Username",
      product: "Product",
      identityProvider: "IdentityProvider",
      status: "Status",
      productUserArn: "ProductUserArn",
      statusMessage: "StatusMessage",
      domain: "Domain",
      subscriptionStartDate: "SubscriptionStartDate",
      subscriptionEndDate: "SubscriptionEndDate",
      licenseExpirationDate: "LicenseExpirationDate",
    },
  },
  { additionalProperties: s.json() },
);
