import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusAvailableSchema, type StatusAvailable } from "./status-available.js";

export type CreateLicenseVersionResponse = {
  /** License ARN. */
  licenseArn?: string;
  /** New version of the license. */
  version?: string;
  /** License status. */
  status?: StatusAvailable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLicenseVersionResponseSchema: Schema<CreateLicenseVersionResponse> =
  s.object<CreateLicenseVersionResponse>(
    {
      licenseArn: s.optional(s.string()),
      version: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAvailableSchema)),
      _keysMap: {
        licenseArn: "LicenseArn",
        version: "Version",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
