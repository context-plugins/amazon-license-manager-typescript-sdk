import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecretsManagerCredentialsProvider = {
  /** The ID of the Secrets Manager secret that contains credentials. */
  secretId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secretsManagerCredentialsProviderSchema: Schema<SecretsManagerCredentialsProvider> =
  s.object<SecretsManagerCredentialsProvider>(
    {
      secretId: s.optional(s.string()),
      _keysMap: {
        secretId: "SecretId",
      },
    },
    { additionalProperties: s.json() },
  );
