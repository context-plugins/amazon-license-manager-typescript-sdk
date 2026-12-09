import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ListReceivedLicensesRequest = {
  /** Amazon Resource Names (ARNs) of the licenses. */
  licenseArns?: string[];
  /**
   * Filters to scope the results. The following filters are supported: ProductSKU Status
   * Fingerprint IssuerName Beneficiary
   */
  filters?: Filter[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Maximum number of results to return in a single call. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReceivedLicensesRequestSchema: Schema<ListReceivedLicensesRequest> =
  s.object<ListReceivedLicensesRequest>(
    {
      licenseArns: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        licenseArns: "LicenseArns",
        filters: "Filters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
