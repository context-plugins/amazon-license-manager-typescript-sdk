import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLicenseAssetGroupRequest = {
  /** Amazon Resource Name (ARN) of the license asset group. */
  licenseAssetGroupArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLicenseAssetGroupRequestSchema: Schema<GetLicenseAssetGroupRequest> =
  s.object<GetLicenseAssetGroupRequest>(
    {
      licenseAssetGroupArn: s.string(),
      _keysMap: {
        licenseAssetGroupArn: "LicenseAssetGroupArn",
      },
    },
    { additionalProperties: s.json() },
  );
