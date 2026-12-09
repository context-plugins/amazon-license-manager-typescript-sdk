import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLicenseManagerReportGeneratorRequest = {
  /** Amazon Resource Name (ARN) of the report generator to be deleted. */
  licenseManagerReportGeneratorArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLicenseManagerReportGeneratorRequestSchema: Schema<DeleteLicenseManagerReportGeneratorRequest> =
  s.object<DeleteLicenseManagerReportGeneratorRequest>(
    {
      licenseManagerReportGeneratorArn: s.string(),
      _keysMap: {
        licenseManagerReportGeneratorArn: "LicenseManagerReportGeneratorArn",
      },
    },
    { additionalProperties: s.json() },
  );
