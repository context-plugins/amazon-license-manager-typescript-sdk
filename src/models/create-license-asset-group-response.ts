import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLicenseAssetGroupResponse = {
  /** Amazon Resource Name (ARN) of the license asset group. */
  licenseAssetGroupArn: string;
  /** License asset group status. */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLicenseAssetGroupResponseSchema: Schema<CreateLicenseAssetGroupResponse> =
  s.object<CreateLicenseAssetGroupResponse>(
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
