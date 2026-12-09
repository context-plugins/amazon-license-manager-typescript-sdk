import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseAssetGroupSchema, type LicenseAssetGroup } from "./license-asset-group.js";

export type ListLicenseAssetGroupsResponse = {
  /** License asset groups. */
  licenseAssetGroups?: LicenseAssetGroup[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLicenseAssetGroupsResponseSchema: Schema<ListLicenseAssetGroupsResponse> =
  s.object<ListLicenseAssetGroupsResponse>(
    {
      licenseAssetGroups: s.optional(s.array(s.lazy(() => licenseAssetGroupSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        licenseAssetGroups: "LicenseAssetGroups",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
