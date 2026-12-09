import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubscriptionListRegisteredSubscriptionProvidersRequest = {
  /** To filter your results, specify which subscription providers to return in the list. */
  subscriptionProviderSources?: string[];
  /** The maximum items to return in a request. */
  maxResults?: number;
  /**
   * A token to specify where to start paginating. This is the nextToken from a previously truncated
   * response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionListRegisteredSubscriptionProvidersRequestSchema: Schema<SubscriptionListRegisteredSubscriptionProvidersRequest> =
  s.object<SubscriptionListRegisteredSubscriptionProvidersRequest>(
    {
      subscriptionProviderSources: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        subscriptionProviderSources: "SubscriptionProviderSources",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
