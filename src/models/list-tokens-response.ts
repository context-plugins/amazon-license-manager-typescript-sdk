import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tokenDataSchema, type TokenData } from "./token-data.js";

export type ListTokensResponse = {
  /** Received token details. */
  tokens?: TokenData[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTokensResponseSchema: Schema<ListTokensResponse> = s.object<ListTokensResponse>(
  {
    tokens: s.optional(s.array(s.lazy(() => tokenDataSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      tokens: "Tokens",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
