import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grantSchema, type Grant } from "./grant.js";

export type GetGrantResponse = {
  grant?: Grant;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGrantResponseSchema: Schema<GetGrantResponse> = s.object<GetGrantResponse>(
  {
    grant: s.optional(s.lazy(() => grantSchema)),
    _keysMap: {
      grant: "Grant",
    },
  },
  { additionalProperties: s.json() },
);
