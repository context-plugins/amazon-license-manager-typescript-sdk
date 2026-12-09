import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ListLicenseConfigurationsRequest = {
  /** Amazon Resource Names (ARN) of the license configurations. */
  licenseConfigurationArns?: string[];
  /** Maximum number of results to return in a single call. */
  maxResults?: number;
  /** Token for the next set of results. */
  nextToken?: string;
  /**
   * Filters to scope the results. The following filters and logical operators are supported:
   * licenseCountingType - The dimension for which licenses are counted. Possible values are vCPU |
   * Instance | Core | Socket. enforceLicenseCount - A Boolean value that indicates whether hard
   * license enforcement is used. usagelimitExceeded - A Boolean value that indicates whether the
   * available licenses have been exceeded.
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLicenseConfigurationsRequestSchema: Schema<ListLicenseConfigurationsRequest> =
  s.object<ListLicenseConfigurationsRequest>(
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
