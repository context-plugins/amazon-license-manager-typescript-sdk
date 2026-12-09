import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  licenseManagerUserSubscriptionsFilterSchema,
  type LicenseManagerUserSubscriptionsFilter,
} from "./license-manager-user-subscriptions-filter.js";

export type IdentityProviderListIdentityProvidersRequest = {
  /** The maximum number of results to return from a single request. */
  maxResults?: number;
  /** You can use the following filters to streamline results: Product DirectoryId */
  filters?: LicenseManagerUserSubscriptionsFilter[];
  /**
   * A token to specify where to start paginating. This is the nextToken from a previously truncated
   * response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityProviderListIdentityProvidersRequestSchema: Schema<IdentityProviderListIdentityProvidersRequest> =
  s.object<IdentityProviderListIdentityProvidersRequest>(
    {
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => licenseManagerUserSubscriptionsFilterSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        maxResults: "MaxResults",
        filters: "Filters",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
