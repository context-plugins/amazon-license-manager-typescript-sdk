import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityProviderSchema, type IdentityProvider } from "./identity-provider.js";

export type IdentityProviderDeregisterIdentityProviderRequest = {
  /** Exactly one member is set. */
  identityProvider?: IdentityProvider;
  /**
   * The name of the user-based subscription product. Valid values: VISUAL_STUDIO_ENTERPRISE |
   * VISUAL_STUDIO_PROFESSIONAL | OFFICE_PROFESSIONAL_PLUS | OFFICE_STANDARD |
   * REMOTE_DESKTOP_SERVICES
   */
  product?: string;
  /** The Amazon Resource Name (ARN) that identifies the identity provider to deregister. */
  identityProviderArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityProviderDeregisterIdentityProviderRequestSchema: Schema<IdentityProviderDeregisterIdentityProviderRequest> =
  s.object<IdentityProviderDeregisterIdentityProviderRequest>(
    {
      identityProvider: s.optional(s.lazy(() => identityProviderSchema)),
      product: s.optional(s.string()),
      identityProviderArn: s.optional(s.string()),
      _keysMap: {
        identityProvider: "IdentityProvider",
        product: "Product",
        identityProviderArn: "IdentityProviderArn",
      },
    },
    { additionalProperties: s.json() },
  );
