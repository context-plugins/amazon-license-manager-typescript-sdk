import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ListLicenseAssetRulesetsRequest = {
  /** Filters to scope the results. Following filters are supported Name */
  filters?: Filter[];
  /** Specifies whether to show License Manager managed license asset rulesets. */
  showAwsManagedLicenseAssetRulesets?: boolean;
  /** Maximum number of results to return in a single call. */
  maxResults?: number;
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLicenseAssetRulesetsRequestSchema: Schema<ListLicenseAssetRulesetsRequest> =
  s.object<ListLicenseAssetRulesetsRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      showAwsManagedLicenseAssetRulesets: s.optional(s.boolean()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        filters: "Filters",
        showAwsManagedLicenseAssetRulesets: "ShowAWSManagedLicenseAssetRulesets",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
