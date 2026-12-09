import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceUserSummarySchema, type InstanceUserSummary } from "./instance-user-summary.js";

export type ListUserAssociationsResponse = {
  /** Metadata that describes the list user association operation. */
  instanceUserSummaries?: InstanceUserSummary[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUserAssociationsResponseSchema: Schema<ListUserAssociationsResponse> =
  s.object<ListUserAssociationsResponse>(
    {
      instanceUserSummaries: s.optional(s.array(s.lazy(() => instanceUserSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instanceUserSummaries: "InstanceUserSummaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
