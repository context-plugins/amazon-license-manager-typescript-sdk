import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAccessTokenRequest = {
  /** Refresh token, encoded as a JWT token. */
  token: string;
  /** Token properties to validate against those present in the JWT token. */
  tokenProperties?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccessTokenRequestSchema: Schema<GetAccessTokenRequest> = s.object<GetAccessTokenRequest>(
  {
    token: s.string(),
    tokenProperties: s.optional(s.array(s.string())),
    _keysMap: {
      token: "Token",
      tokenProperties: "TokenProperties",
    },
  },
  { additionalProperties: s.json() },
);
