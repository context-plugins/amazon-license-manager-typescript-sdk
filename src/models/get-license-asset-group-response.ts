import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseAssetGroupSchema, type LicenseAssetGroup } from "./license-asset-group.js";

export type GetLicenseAssetGroupResponse = {
  licenseAssetGroup: LicenseAssetGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLicenseAssetGroupResponseSchema: Schema<GetLicenseAssetGroupResponse> =
  s.object<GetLicenseAssetGroupResponse>(
    {
      licenseAssetGroup: licenseAssetGroupSchema,
      _keysMap: {
        licenseAssetGroup: "LicenseAssetGroup",
      },
    },
    { additionalProperties: s.json() },
  );
