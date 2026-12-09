import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  licenseManagerLinuxSubscriptionsFilterSchema,
  type LicenseManagerLinuxSubscriptionsFilter,
} from "./license-manager-linux-subscriptions-filter.js";

export type SubscriptionListLinuxSubscriptionsRequest = {
  /**
   * An array of structures that you can use to filter the results to those that match one or more
   * sets of key-value pairs that you specify. For example, you can filter by the name of
   * Subscription with an optional operator to see subscriptions that match, partially match, or
   * don't match a certain subscription's name. The valid names for this filter are: Subscription
   * The valid Operators for this filter are: contains equals Notequal
   */
  filters?: LicenseManagerLinuxSubscriptionsFilter[];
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

export const subscriptionListLinuxSubscriptionsRequestSchema: Schema<SubscriptionListLinuxSubscriptionsRequest> =
  s.object<SubscriptionListLinuxSubscriptionsRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => licenseManagerLinuxSubscriptionsFilterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
