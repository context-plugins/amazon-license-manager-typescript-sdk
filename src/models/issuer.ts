import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Issuer = {
  /** Issuer name. */
  name: string;
  /**
   * Asymmetric KMS key from Key Management Service. The KMS key must have a key usage of sign and
   * verify, and support the RSASSA-PSS SHA-256 signing algorithm.
   */
  signKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const issuerSchema: Schema<Issuer> = s.object<Issuer>(
  {
    name: s.string(),
    signKey: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      signKey: "SignKey",
    },
  },
  { additionalProperties: s.json() },
);
