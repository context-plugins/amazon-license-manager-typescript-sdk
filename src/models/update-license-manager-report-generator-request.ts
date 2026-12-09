import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportContextSchema, type ReportContext } from "./report-context.js";
import { reportFrequencySchema, type ReportFrequency } from "./report-frequency.js";
import { typeSchema, type Type } from "./type.js";

export type UpdateLicenseManagerReportGeneratorRequest = {
  /** Amazon Resource Name (ARN) of the report generator to update. */
  licenseManagerReportGeneratorArn: string;
  /** Name of the report generator. */
  reportGeneratorName: string;
  /**
   * Type of reports to generate. The following report types are supported: License configuration
   * report - Reports the number and details of consumed licenses for a license configuration.
   * Resource report - Reports the tracked licenses and resource consumption for a license
   * configuration.
   */
  type: Type[];
  reportContext: ReportContext;
  reportFrequency: ReportFrequency;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken: string;
  /** Description of the report generator. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLicenseManagerReportGeneratorRequestSchema: Schema<UpdateLicenseManagerReportGeneratorRequest> =
  s.object<UpdateLicenseManagerReportGeneratorRequest>(
    {
      licenseManagerReportGeneratorArn: s.string(),
      reportGeneratorName: s.string(),
      type: s.array(s.lazy(() => typeSchema)),
      reportContext: reportContextSchema,
      reportFrequency: reportFrequencySchema,
      clientToken: s.string(),
      description: s.optional(s.string()),
      _keysMap: {
        licenseManagerReportGeneratorArn: "LicenseManagerReportGeneratorArn",
        reportGeneratorName: "ReportGeneratorName",
        type: "Type",
        reportContext: "ReportContext",
        reportFrequency: "ReportFrequency",
        clientToken: "ClientToken",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
