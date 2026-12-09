import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTokenRequest = {
  /** Token ID. */
  tokenId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTokenRequestSchema: Schema<DeleteTokenRequest> = s.object<DeleteTokenRequest>(
  {
    tokenId: s.string(),
    _keysMap: {
      tokenId: "TokenId",
    },
  },
  { additionalProperties: s.json() },
);
