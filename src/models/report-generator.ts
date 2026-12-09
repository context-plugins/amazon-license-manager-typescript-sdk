import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportContextSchema, type ReportContext } from "./report-context.js";
import { reportFrequencySchema, type ReportFrequency } from "./report-frequency.js";
import { reportTypeSchema, type ReportType } from "./report-type.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";
import { tagSchema, type Tag } from "./tag.js";

export type ReportGenerator = {
  /** Name of the report generator. */
  reportGeneratorName?: string;
  /** Type of reports that are generated. */
  reportType?: ReportType[];
  reportContext?: ReportContext;
  reportFrequency?: ReportFrequency;
  /** Amazon Resource Name (ARN) of the report generator. */
  licenseManagerReportGeneratorArn?: string;
  /** Status of the last report generation attempt. */
  lastRunStatus?: string;
  /** Failure message for the last report generation attempt. */
  lastRunFailureReason?: string;
  /** Time the last report was generated at. */
  lastReportGenerationTime?: string;
  /** The Amazon Web Services account ID used to create the report generator. */
  reportCreatorAccount?: string;
  /** Description of the report generator. */
  description?: string;
  s3Location?: S3Location;
  /** Time the report was created. */
  createTime?: string;
  /** Tags associated with the report generator. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportGeneratorSchema: Schema<ReportGenerator> = s.object<ReportGenerator>(
  {
    reportGeneratorName: s.optional(s.string()),
    reportType: s.optional(s.array(s.lazy(() => reportTypeSchema))),
    reportContext: s.optional(s.lazy(() => reportContextSchema)),
    reportFrequency: s.optional(s.lazy(() => reportFrequencySchema)),
    licenseManagerReportGeneratorArn: s.optional(s.string()),
    lastRunStatus: s.optional(s.string()),
    lastRunFailureReason: s.optional(s.string()),
    lastReportGenerationTime: s.optional(s.string()),
    reportCreatorAccount: s.optional(s.string()),
    description: s.optional(s.string()),
    s3Location: s.optional(s.lazy(() => s3LocationSchema)),
    createTime: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      reportGeneratorName: "ReportGeneratorName",
      reportType: "ReportType",
      reportContext: "ReportContext",
      reportFrequency: "ReportFrequency",
      licenseManagerReportGeneratorArn: "LicenseManagerReportGeneratorArn",
      lastRunStatus: "LastRunStatus",
      lastRunFailureReason: "LastRunFailureReason",
      lastReportGenerationTime: "LastReportGenerationTime",
      reportCreatorAccount: "ReportCreatorAccount",
      description: "Description",
      s3Location: "S3Location",
      createTime: "CreateTime",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
