import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  registeredSubscriptionProviderSchema,
  type RegisteredSubscriptionProvider,
} from "./registered-subscription-provider.js";

export type ListRegisteredSubscriptionProvidersResponse = {
  /** The list of BYOL registration resources that fit the criteria you specified in the request. */
  registeredSubscriptionProviders?: RegisteredSubscriptionProvider[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRegisteredSubscriptionProvidersResponseSchema: Schema<ListRegisteredSubscriptionProvidersResponse> =
  s.object<ListRegisteredSubscriptionProvidersResponse>(
    {
      registeredSubscriptionProviders: s.optional(
        s.array(s.lazy(() => registeredSubscriptionProviderSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        registeredSubscriptionProviders: "RegisteredSubscriptionProviders",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
