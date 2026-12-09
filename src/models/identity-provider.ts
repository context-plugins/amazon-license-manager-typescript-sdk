import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  activeDirectoryIdentityProviderSchema,
  type ActiveDirectoryIdentityProvider,
} from "./active-directory-identity-provider.js";

/** Exactly one member is set. */
export type IdentityProvider = {
  activeDirectoryIdentityProvider?: ActiveDirectoryIdentityProvider;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityProviderSchema: Schema<IdentityProvider> = s.object<IdentityProvider>(
  {
    activeDirectoryIdentityProvider: s.optional(s.lazy(() => activeDirectoryIdentityProviderSchema)),
    _keysMap: {
      activeDirectoryIdentityProvider: "ActiveDirectoryIdentityProvider",
    },
  },
  { additionalProperties: s.json() },
);
