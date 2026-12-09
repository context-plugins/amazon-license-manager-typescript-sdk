import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsLicenseManagerLicenseApiSchema,
  type StatusAwsLicenseManagerLicenseApi,
} from "./status-aws-license-manager-license-api.js";

export type CreateLicenseResponse = {
  /** Amazon Resource Name (ARN) of the license. */
  licenseArn?: string;
  /** License status. */
  status?: StatusAwsLicenseManagerLicenseApi;
  /** License version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLicenseResponseSchema: Schema<CreateLicenseResponse> = s.object<CreateLicenseResponse>(
  {
    licenseArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsLicenseManagerLicenseApiSchema)),
    version: s.optional(s.string()),
    _keysMap: {
      licenseArn: "LicenseArn",
      status: "Status",
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
