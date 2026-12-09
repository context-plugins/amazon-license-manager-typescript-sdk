import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityProviderSchema, type IdentityProvider } from "./identity-provider.js";
import { settingsSchema, type Settings } from "./settings.js";

export type IdentityProviderRegisterIdentityProviderRequest = {
  /** Exactly one member is set. */
  identityProvider: IdentityProvider;
  /**
   * The name of the user-based subscription product. Valid values: VISUAL_STUDIO_ENTERPRISE |
   * VISUAL_STUDIO_PROFESSIONAL | OFFICE_PROFESSIONAL_PLUS | OFFICE_STANDARD |
   * REMOTE_DESKTOP_SERVICES
   */
  product: string;
  settings?: Settings;
  /** The tags that apply to the identity provider's registration. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityProviderRegisterIdentityProviderRequestSchema: Schema<IdentityProviderRegisterIdentityProviderRequest> =
  s.object<IdentityProviderRegisterIdentityProviderRequest>(
    {
      identityProvider: identityProviderSchema,
      product: s.string(),
      settings: s.optional(s.lazy(() => settingsSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        identityProvider: "IdentityProvider",
        product: "Product",
        settings: "Settings",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
