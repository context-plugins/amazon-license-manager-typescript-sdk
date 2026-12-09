import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityProviderSchema, type IdentityProvider } from "./identity-provider.js";

export type UserStopProductSubscriptionRequest = {
  /** The user name from the identity provider for the user. */
  username?: string;
  /** Exactly one member is set. */
  identityProvider?: IdentityProvider;
  /**
   * The name of the user-based subscription product. Valid values: VISUAL_STUDIO_ENTERPRISE |
   * VISUAL_STUDIO_PROFESSIONAL | OFFICE_PROFESSIONAL_PLUS | OFFICE_STANDARD |
   * REMOTE_DESKTOP_SERVICES
   */
  product?: string;
  /** The Amazon Resource Name (ARN) of the product user. */
  productUserArn?: string;
  /**
   * The domain name of the Active Directory that contains the user for whom to stop the product
   * subscription.
   */
  domain?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userStopProductSubscriptionRequestSchema: Schema<UserStopProductSubscriptionRequest> =
  s.object<UserStopProductSubscriptionRequest>(
    {
      username: s.optional(s.string()),
      identityProvider: s.optional(s.lazy(() => identityProviderSchema)),
      product: s.optional(s.string()),
      productUserArn: s.optional(s.string()),
      domain: s.optional(s.string()),
      _keysMap: {
        username: "Username",
        identityProvider: "IdentityProvider",
        product: "Product",
        productUserArn: "ProductUserArn",
        domain: "Domain",
      },
    },
    { additionalProperties: s.json() },
  );
