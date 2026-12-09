import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityProviderSchema, type IdentityProvider } from "./identity-provider.js";
import { updateSettingsSchema, type UpdateSettings } from "./update-settings.js";

export type IdentityProviderUpdateIdentityProviderSettingsRequest = {
  /** Exactly one member is set. */
  identityProvider?: IdentityProvider;
  /**
   * The name of the user-based subscription product. Valid values: VISUAL_STUDIO_ENTERPRISE |
   * VISUAL_STUDIO_PROFESSIONAL | OFFICE_PROFESSIONAL_PLUS | OFFICE_STANDARD |
   * REMOTE_DESKTOP_SERVICES
   */
  product?: string;
  /** The Amazon Resource Name (ARN) of the identity provider to update. */
  identityProviderArn?: string;
  updateSettings: UpdateSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityProviderUpdateIdentityProviderSettingsRequestSchema: Schema<IdentityProviderUpdateIdentityProviderSettingsRequest> =
  s.object<IdentityProviderUpdateIdentityProviderSettingsRequest>(
    {
      identityProvider: s.optional(s.lazy(() => identityProviderSchema)),
      product: s.optional(s.string()),
      identityProviderArn: s.optional(s.string()),
      updateSettings: updateSettingsSchema,
      _keysMap: {
        identityProvider: "IdentityProvider",
        product: "Product",
        identityProviderArn: "IdentityProviderArn",
        updateSettings: "UpdateSettings",
      },
    },
    { additionalProperties: s.json() },
  );
