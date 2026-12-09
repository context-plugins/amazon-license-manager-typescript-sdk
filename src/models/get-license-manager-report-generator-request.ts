import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLicenseManagerReportGeneratorRequest = {
  /** Amazon Resource Name (ARN) of the report generator. */
  licenseManagerReportGeneratorArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLicenseManagerReportGeneratorRequestSchema: Schema<GetLicenseManagerReportGeneratorRequest> =
  s.object<GetLicenseManagerReportGeneratorRequest>(
    {
      licenseManagerReportGeneratorArn: s.string(),
      _keysMap: {
        licenseManagerReportGeneratorArn: "LicenseManagerReportGeneratorArn",
      },
    },
    { additionalProperties: s.json() },
  );
