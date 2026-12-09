import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLicenseRequest = {
  /** Amazon Resource Name (ARN) of the license. */
  licenseArn: string;
  /** License version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLicenseRequestSchema: Schema<GetLicenseRequest> = s.object<GetLicenseRequest>(
  {
    licenseArn: s.string(),
    version: s.optional(s.string()),
    _keysMap: {
      licenseArn: "LicenseArn",
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
