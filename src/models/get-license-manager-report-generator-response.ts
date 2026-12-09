import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportGeneratorSchema, type ReportGenerator } from "./report-generator.js";

export type GetLicenseManagerReportGeneratorResponse = {
  reportGenerator?: ReportGenerator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLicenseManagerReportGeneratorResponseSchema: Schema<GetLicenseManagerReportGeneratorResponse> =
  s.object<GetLicenseManagerReportGeneratorResponse>(
    {
      reportGenerator: s.optional(s.lazy(() => reportGeneratorSchema)),
      _keysMap: {
        reportGenerator: "ReportGenerator",
      },
    },
    { additionalProperties: s.json() },
  );
