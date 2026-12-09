import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityProviderSchema, type IdentityProvider } from "./identity-provider.js";

export type UserStartProductSubscriptionRequest = {
  /** The user name from the identity provider of the user. */
  username: string;
  /** Exactly one member is set. */
  identityProvider: IdentityProvider;
  /**
   * The name of the user-based subscription product. Valid values: VISUAL_STUDIO_ENTERPRISE |
   * VISUAL_STUDIO_PROFESSIONAL | OFFICE_PROFESSIONAL_PLUS | OFFICE_STANDARD |
   * REMOTE_DESKTOP_SERVICES
   */
  product: string;
  /**
   * The domain name of the Active Directory that contains the user for whom to start the product
   * subscription.
   */
  domain?: string;
  /** The tags that apply to the product subscription. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userStartProductSubscriptionRequestSchema: Schema<UserStartProductSubscriptionRequest> =
  s.object<UserStartProductSubscriptionRequest>(
    {
      username: s.string(),
      identityProvider: identityProviderSchema,
      product: s.string(),
      domain: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        username: "Username",
        identityProvider: "IdentityProvider",
        product: "Product",
        domain: "Domain",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
