import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TokenData = {
  /** Token ID. */
  tokenId?: string;
  /** Type of token generated. The supported value is REFRESH_TOKEN. */
  tokenType?: string;
  /** Amazon Resource Name (ARN) of the license. */
  licenseArn?: string;
  /** Token expiration time, in ISO8601-UTC format. */
  expirationTime?: string;
  /** Data specified by the caller. */
  tokenProperties?: string[];
  /** Amazon Resource Names (ARN) of the roles included in the token. */
  roleArns?: string[];
  /** Token status. The possible values are AVAILABLE and DELETED. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenDataSchema: Schema<TokenData> = s.object<TokenData>(
  {
    tokenId: s.optional(s.string()),
    tokenType: s.optional(s.string()),
    licenseArn: s.optional(s.string()),
    expirationTime: s.optional(s.string()),
    tokenProperties: s.optional(s.array(s.string())),
    roleArns: s.optional(s.array(s.string())),
    status: s.optional(s.string()),
    _keysMap: {
      tokenId: "TokenId",
      tokenType: "TokenType",
      licenseArn: "LicenseArn",
      expirationTime: "ExpirationTime",
      tokenProperties: "TokenProperties",
      roleArns: "RoleArns",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
