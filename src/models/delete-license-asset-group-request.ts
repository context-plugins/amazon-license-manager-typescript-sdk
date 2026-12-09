import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLicenseAssetGroupRequest = {
  /** Amazon Resource Name (ARN) of the license asset group. */
  licenseAssetGroupArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLicenseAssetGroupRequestSchema: Schema<DeleteLicenseAssetGroupRequest> =
  s.object<DeleteLicenseAssetGroupRequest>(
    {
      licenseAssetGroupArn: s.string(),
      _keysMap: {
        licenseAssetGroupArn: "LicenseAssetGroupArn",
      },
    },
    { additionalProperties: s.json() },
  );
