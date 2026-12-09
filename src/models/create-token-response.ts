import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tokenTypeSchema, type TokenType } from "./token-type.js";

export type CreateTokenResponse = {
  /** Token ID. */
  tokenId?: string;
  /** Token type. */
  tokenType?: TokenType;
  /** Refresh token, encoded as a JWT token. */
  token?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTokenResponseSchema: Schema<CreateTokenResponse> = s.object<CreateTokenResponse>(
  {
    tokenId: s.optional(s.string()),
    tokenType: s.optional(s.lazy(() => tokenTypeSchema)),
    token: s.optional(s.string()),
    _keysMap: {
      tokenId: "TokenId",
      tokenType: "TokenType",
      token: "Token",
    },
  },
  { additionalProperties: s.json() },
);
