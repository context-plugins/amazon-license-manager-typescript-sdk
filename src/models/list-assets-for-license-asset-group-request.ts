import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAssetsForLicenseAssetGroupRequest = {
  /** Amazon Resource Name (ARN) of the license asset group. */
  licenseAssetGroupArn: string;
  /** Asset type. The possible values are Instance | License | LicenseConfiguration. */
  assetType: string;
  /** Maximum number of results to return in a single call. */
  maxResults?: number;
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssetsForLicenseAssetGroupRequestSchema: Schema<ListAssetsForLicenseAssetGroupRequest> =
  s.object<ListAssetsForLicenseAssetGroupRequest>(
    {
      licenseAssetGroupArn: s.string(),
      assetType: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        licenseAssetGroupArn: "LicenseAssetGroupArn",
        assetType: "AssetType",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
