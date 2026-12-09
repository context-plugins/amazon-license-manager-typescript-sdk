import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityProviderSchema, type IdentityProvider } from "./identity-provider.js";
import {
  licenseManagerUserSubscriptionsFilterSchema,
  type LicenseManagerUserSubscriptionsFilter,
} from "./license-manager-user-subscriptions-filter.js";

export type UserListProductSubscriptionsRequest = {
  /**
   * The name of the user-based subscription product. Valid values: VISUAL_STUDIO_ENTERPRISE |
   * VISUAL_STUDIO_PROFESSIONAL | OFFICE_PROFESSIONAL_PLUS | OFFICE_STANDARD |
   * REMOTE_DESKTOP_SERVICES
   */
  product?: string;
  /** Exactly one member is set. */
  identityProvider: IdentityProvider;
  /** The maximum number of results to return from a single request. */
  maxResults?: number;
  /** You can use the following filters to streamline results: Status Username Domain */
  filters?: LicenseManagerUserSubscriptionsFilter[];
  /**
   * A token to specify where to start paginating. This is the nextToken from a previously truncated
   * response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userListProductSubscriptionsRequestSchema: Schema<UserListProductSubscriptionsRequest> =
  s.object<UserListProductSubscriptionsRequest>(
    {
      product: s.optional(s.string()),
      identityProvider: identityProviderSchema,
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => licenseManagerUserSubscriptionsFilterSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        product: "Product",
        identityProvider: "IdentityProvider",
        maxResults: "MaxResults",
        filters: "Filters",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
