import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ListUsageForLicenseConfigurationRequest = {
  /** Amazon Resource Name (ARN) of the license configuration. */
  licenseConfigurationArn: string;
  /** Maximum number of results to return in a single call. */
  maxResults?: number;
  /** Token for the next set of results. */
  nextToken?: string;
  /**
   * Filters to scope the results. The following filters and logical operators are supported:
   * resourceArn - The ARN of the license configuration resource. resourceType - The resource type
   * (EC2_INSTANCE | EC2_HOST | EC2_AMI | SYSTEMS_MANAGER_MANAGED_INSTANCE). resourceAccount - The
   * ID of the account that owns the resource.
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUsageForLicenseConfigurationRequestSchema: Schema<ListUsageForLicenseConfigurationRequest> =
  s.object<ListUsageForLicenseConfigurationRequest>(
    {
      licenseConfigurationArn: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        licenseConfigurationArn: "LicenseConfigurationArn",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
