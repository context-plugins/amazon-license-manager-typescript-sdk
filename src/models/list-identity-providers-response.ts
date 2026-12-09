import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityProviderSummarySchema, type IdentityProviderSummary } from "./identity-provider-summary.js";

export type ListIdentityProvidersResponse = {
  /**
   * An array of IdentityProviderSummary resources that contain details about the Active Directory
   * identity providers that meet the request criteria.
   */
  identityProviderSummaries: IdentityProviderSummary[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIdentityProvidersResponseSchema: Schema<ListIdentityProvidersResponse> =
  s.object<ListIdentityProvidersResponse>(
    {
      identityProviderSummaries: s.array(s.lazy(() => identityProviderSummarySchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        identityProviderSummaries: "IdentityProviderSummaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
