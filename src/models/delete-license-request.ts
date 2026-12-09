import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLicenseRequest = {
  /** Amazon Resource Name (ARN) of the license. */
  licenseArn: string;
  /** Current version of the license. */
  sourceVersion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLicenseRequestSchema: Schema<DeleteLicenseRequest> = s.object<DeleteLicenseRequest>(
  {
    licenseArn: s.string(),
    sourceVersion: s.string(),
    _keysMap: {
      licenseArn: "LicenseArn",
      sourceVersion: "SourceVersion",
    },
  },
  { additionalProperties: s.json() },
);
