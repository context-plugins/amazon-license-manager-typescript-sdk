import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateTokenRequest = {
  /**
   * Amazon Resource Name (ARN) of the license. The ARN is mapped to the aud claim of the JWT token.
   */
  licenseArn: string;
  /**
   * Amazon Resource Name (ARN) of the IAM roles to embed in the token. License Manager does not
   * check whether the roles are in use.
   */
  roleArns?: string[];
  /** Token expiration, in days, counted from token creation. The default is 365 days. */
  expirationInDays?: number;
  /**
   * Data specified by the caller to be included in the JWT token. The data is mapped to the amr
   * claim of the JWT token.
   */
  tokenProperties?: string[];
  /** Idempotency token, valid for 10 minutes. */
  clientToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTokenRequestSchema: Schema<CreateTokenRequest> = s.object<CreateTokenRequest>(
  {
    licenseArn: s.string(),
    roleArns: s.optional(s.array(s.string())),
    expirationInDays: s.optional(s.int()),
    tokenProperties: s.optional(s.array(s.string())),
    clientToken: s.string(),
    _keysMap: {
      licenseArn: "LicenseArn",
      roleArns: "RoleArns",
      expirationInDays: "ExpirationInDays",
      tokenProperties: "TokenProperties",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
