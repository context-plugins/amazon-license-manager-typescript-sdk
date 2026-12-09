import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReportContext = {
  /** Amazon Resource Name (ARN) of the license configuration that this generator reports on. */
  licenseConfigurationArns?: string[];
  /** Amazon Resource Names (ARNs) of the license asset groups to include in the report. */
  licenseAssetGroupArns?: string[];
  /** Start date for the report data collection period. */
  reportStartDate?: Date;
  /** End date for the report data collection period. */
  reportEndDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportContextSchema: Schema<ReportContext> = s.object<ReportContext>(
  {
    licenseConfigurationArns: s.optional(s.array(s.string())),
    licenseAssetGroupArns: s.optional(s.array(s.string())),
    reportStartDate: s.optional(s.dateTime()),
    reportEndDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
