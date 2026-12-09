import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { credentialsProviderSchema, type CredentialsProvider } from "./credentials-provider.js";

export type RdsSalSettings = {
  /** Exactly one member is set. */
  rdsSalCredentialsProvider: CredentialsProvider;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsSalSettingsSchema: Schema<RdsSalSettings> = s.object<RdsSalSettings>(
  {
    rdsSalCredentialsProvider: credentialsProviderSchema,
    _keysMap: {
      rdsSalCredentialsProvider: "RdsSalCredentialsProvider",
    },
  },
  { additionalProperties: s.json() },
);
