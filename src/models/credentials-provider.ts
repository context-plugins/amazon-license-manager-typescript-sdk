import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  secretsManagerCredentialsProviderSchema,
  type SecretsManagerCredentialsProvider,
} from "./secrets-manager-credentials-provider.js";

/** Exactly one member is set. */
export type CredentialsProvider = {
  secretsManagerCredentialsProvider?: SecretsManagerCredentialsProvider;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const credentialsProviderSchema: Schema<CredentialsProvider> = s.object<CredentialsProvider>(
  {
    secretsManagerCredentialsProvider: s.optional(s.lazy(() => secretsManagerCredentialsProviderSchema)),
    _keysMap: {
      secretsManagerCredentialsProvider: "SecretsManagerCredentialsProvider",
    },
  },
  { additionalProperties: s.json() },
);
