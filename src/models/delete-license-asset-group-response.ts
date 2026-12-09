import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsLicenseManagerLicenseAssetGroupApiSchema,
  type StatusAwsLicenseManagerLicenseAssetGroupApi,
} from "./status-aws-license-manager-license-asset-group-api.js";

export type DeleteLicenseAssetGroupResponse = {
  /** License asset group status. */
  status: StatusAwsLicenseManagerLicenseAssetGroupApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLicenseAssetGroupResponseSchema: Schema<DeleteLicenseAssetGroupResponse> =
  s.object<DeleteLicenseAssetGroupResponse>(
    {
      status: statusAwsLicenseManagerLicenseAssetGroupApiSchema,
      _keysMap: {
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
