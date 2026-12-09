import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportGeneratorSchema, type ReportGenerator } from "./report-generator.js";

export type ListLicenseManagerReportGeneratorsResponse = {
  /** A report generator that creates periodic reports about your license configurations. */
  reportGenerators?: ReportGenerator[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLicenseManagerReportGeneratorsResponseSchema: Schema<ListLicenseManagerReportGeneratorsResponse> =
  s.object<ListLicenseManagerReportGeneratorsResponse>(
    {
      reportGenerators: s.optional(s.array(s.lazy(() => reportGeneratorSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        reportGenerators: "ReportGenerators",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
