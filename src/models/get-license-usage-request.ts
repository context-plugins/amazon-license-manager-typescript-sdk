import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLicenseUsageRequest = {
  /** Amazon Resource Name (ARN) of the license. */
  licenseArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLicenseUsageRequestSchema: Schema<GetLicenseUsageRequest> = s.object<GetLicenseUsageRequest>(
  {
    licenseArn: s.string(),
    _keysMap: {
      licenseArn: "LicenseArn",
    },
  },
  { additionalProperties: s.json() },
);
