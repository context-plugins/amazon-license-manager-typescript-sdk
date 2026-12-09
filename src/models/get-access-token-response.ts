import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAccessTokenResponse = {
  /** Temporary access token. */
  accessToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccessTokenResponseSchema: Schema<GetAccessTokenResponse> = s.object<GetAccessTokenResponse>(
  {
    accessToken: s.optional(s.string()),
    _keysMap: {
      accessToken: "AccessToken",
    },
  },
  { additionalProperties: s.json() },
);
