import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grantSchema, type Grant } from "./grant.js";

export type ListReceivedGrantsForOrganizationResponse = {
  /** Lists the grants the organization has received. */
  grants?: Grant[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReceivedGrantsForOrganizationResponseSchema: Schema<ListReceivedGrantsForOrganizationResponse> =
  s.object<ListReceivedGrantsForOrganizationResponse>(
    {
      grants: s.optional(s.array(s.lazy(() => grantSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        grants: "Grants",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
