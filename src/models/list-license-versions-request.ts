import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListLicenseVersionsRequest = {
  /** Amazon Resource Name (ARN) of the license. */
  licenseArn: string;
  /** Token for the next set of results. */
  nextToken?: string;
  /** Maximum number of results to return in a single call. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLicenseVersionsRequestSchema: Schema<ListLicenseVersionsRequest> =
  s.object<ListLicenseVersionsRequest>(
    {
      licenseArn: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        licenseArn: "LicenseArn",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
