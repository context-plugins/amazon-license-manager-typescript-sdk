import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  licenseManagerUserSubscriptionsFilterSchema,
  type LicenseManagerUserSubscriptionsFilter,
} from "./license-manager-user-subscriptions-filter.js";

export type InstanceListInstancesRequest = {
  /** The maximum number of results to return from a single request. */
  maxResults?: number;
  /**
   * A token to specify where to start paginating. This is the nextToken from a previously truncated
   * response.
   */
  nextToken?: string;
  /** You can use the following filters to streamline results: Status InstanceId */
  filters?: LicenseManagerUserSubscriptionsFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceListInstancesRequestSchema: Schema<InstanceListInstancesRequest> =
  s.object<InstanceListInstancesRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => licenseManagerUserSubscriptionsFilterSchema))),
      _keysMap: {
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
