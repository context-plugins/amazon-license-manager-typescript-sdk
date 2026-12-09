import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAssociationsForLicenseConfigurationRequest = {
  /** Amazon Resource Name (ARN) of a license configuration. */
  licenseConfigurationArn: string;
  /** Maximum number of results to return in a single call. */
  maxResults?: number;
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssociationsForLicenseConfigurationRequestSchema: Schema<ListAssociationsForLicenseConfigurationRequest> =
  s.object<ListAssociationsForLicenseConfigurationRequest>(
    {
      licenseConfigurationArn: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        licenseConfigurationArn: "LicenseConfigurationArn",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
