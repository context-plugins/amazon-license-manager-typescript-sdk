import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListLicenseSpecificationsForResourceRequest = {
  /** Amazon Resource Name (ARN) of a resource that has an associated license configuration. */
  resourceArn: string;
  /** Maximum number of results to return in a single call. */
  maxResults?: number;
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLicenseSpecificationsForResourceRequestSchema: Schema<ListLicenseSpecificationsForResourceRequest> =
  s.object<ListLicenseSpecificationsForResourceRequest>(
    {
      resourceArn: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        resourceArn: "ResourceArn",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
