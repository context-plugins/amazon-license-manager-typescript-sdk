import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  licenseManagerLinuxSubscriptionsFilterSchema,
  type LicenseManagerLinuxSubscriptionsFilter,
} from "./license-manager-linux-subscriptions-filter.js";

export type SubscriptionListLinuxSubscriptionInstancesRequest = {
  /**
   * An array of structures that you can use to filter the results by your specified criteria. For
   * example, you can specify Region in the Name, with the contains operator to list all
   * subscriptions that match a partial string in the Value, such as us-west. For each filter, you
   * can specify one of the following values for the Name key to streamline results: AccountID AmiID
   * DualSubscription InstanceID InstanceType ProductCode Region Status UsageOperation For each
   * filter, you can use one of the following Operator values to define the behavior of the filter:
   * contains equals Notequal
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

export const subscriptionListLinuxSubscriptionInstancesRequestSchema: Schema<SubscriptionListLinuxSubscriptionInstancesRequest> =
  s.object<SubscriptionListLinuxSubscriptionInstancesRequest>(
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
