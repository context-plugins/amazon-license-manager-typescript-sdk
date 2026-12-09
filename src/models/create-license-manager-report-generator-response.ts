import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLicenseManagerReportGeneratorResponse = {
  /** The Amazon Resource Name (ARN) of the new report generator. */
  licenseManagerReportGeneratorArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLicenseManagerReportGeneratorResponseSchema: Schema<CreateLicenseManagerReportGeneratorResponse> =
  s.object<CreateLicenseManagerReportGeneratorResponse>(
    {
      licenseManagerReportGeneratorArn: s.optional(s.string()),
      _keysMap: {
        licenseManagerReportGeneratorArn: "LicenseManagerReportGeneratorArn",
      },
    },
    { additionalProperties: s.json() },
  );
