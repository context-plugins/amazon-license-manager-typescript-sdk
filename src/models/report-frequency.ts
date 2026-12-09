import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { periodSchema, type Period } from "./period.js";

export type ReportFrequency = {
  /**
   * Number of times within the frequency period that a report is generated. The only supported
   * value is 1.
   */
  value?: number;
  /** Time period between each report. The period can be daily, weekly, or monthly. */
  period?: Period;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportFrequencySchema: Schema<ReportFrequency> = s.object<ReportFrequency>(
  {
    value: s.optional(s.int()),
    period: s.optional(s.lazy(() => periodSchema)),
  },
  { additionalProperties: s.json() },
);
