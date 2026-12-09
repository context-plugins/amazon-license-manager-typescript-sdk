import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateLicenseAssetGroupResponse = {
  /** Amazon Resource Name (ARN) of the license asset group. */
  licenseAssetGroupArn: string;
  /** License asset group status. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLicenseAssetGroupResponseSchema: Schema<UpdateLicenseAssetGroupResponse> =
  s.object<UpdateLicenseAssetGroupResponse>(
    {
      licenseAssetGroupArn: s.string(),
      status: s.string(),
      _keysMap: {
        licenseAssetGroupArn: "LicenseAssetGroupArn",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
