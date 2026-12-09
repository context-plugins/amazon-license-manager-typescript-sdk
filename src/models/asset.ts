import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Asset = {
  /** Amazon Resource Name (ARN) of the asset. */
  assetArn?: string;
  /** Latest asset discovery time. */
  latestAssetDiscoveryTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetSchema: Schema<Asset> = s.object<Asset>(
  {
    assetArn: s.optional(s.string()),
    latestAssetDiscoveryTime: s.optional(s.dateTime()),
    _keysMap: {
      assetArn: "AssetArn",
      latestAssetDiscoveryTime: "LatestAssetDiscoveryTime",
    },
  },
  { additionalProperties: s.json() },
);
