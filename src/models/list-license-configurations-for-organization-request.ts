import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ListLicenseConfigurationsForOrganizationRequest = {
  /** License configuration ARNs. */
  licenseConfigurationArns?: string[];
  /** Maximum number of results to return in a single call. */
  maxResults?: number;
  /** Token for the next set of results. */
  nextToken?: string;
  /** Filters to scope the results. */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLicenseConfigurationsForOrganizationRequestSchema: Schema<ListLicenseConfigurationsForOrganizationRequest> =
  s.object<ListLicenseConfigurationsForOrganizationRequest>(
    {
      licenseConfigurationArns: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        licenseConfigurationArns: "LicenseConfigurationArns",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
