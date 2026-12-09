import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityProviderSchema, type IdentityProvider } from "./identity-provider.js";
import { settingsSchema, type Settings } from "./settings.js";

export type IdentityProviderSummary = {
  /** Exactly one member is set. */
  identityProvider: IdentityProvider;
  settings: Settings;
  /** The name of the user-based subscription product. */
  product: string;
  /** The status of the identity provider. */
  status: string;
  /** The Amazon Resource Name (ARN) of the identity provider. */
  identityProviderArn?: string;
  /** The failure message associated with an identity provider. */
  failureMessage?: string;
  /** The AWS Account ID of the owner of this resource. */
  ownerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityProviderSummarySchema: Schema<IdentityProviderSummary> =
  s.object<IdentityProviderSummary>(
    {
      identityProvider: identityProviderSchema,
      settings: settingsSchema,
      product: s.string(),
      status: s.string(),
      identityProviderArn: s.optional(s.string()),
      failureMessage: s.optional(s.string()),
      ownerAccountId: s.optional(s.string()),
      _keysMap: {
        identityProvider: "IdentityProvider",
        settings: "Settings",
        product: "Product",
        status: "Status",
        identityProviderArn: "IdentityProviderArn",
        failureMessage: "FailureMessage",
        ownerAccountId: "OwnerAccountId",
      },
    },
    { additionalProperties: s.json() },
  );
