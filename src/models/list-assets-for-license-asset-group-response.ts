import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetSchema, type Asset } from "./asset.js";

export type ListAssetsForLicenseAssetGroupResponse = {
  /** Assets. */
  assets?: Asset[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssetsForLicenseAssetGroupResponseSchema: Schema<ListAssetsForLicenseAssetGroupResponse> =
  s.object<ListAssetsForLicenseAssetGroupResponse>(
    {
      assets: s.optional(s.array(s.lazy(() => assetSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        assets: "Assets",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
