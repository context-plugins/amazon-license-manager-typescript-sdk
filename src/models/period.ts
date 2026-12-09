import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Time period between each report. The period can be daily, weekly, or monthly. */
export const Period = {
  Day: "DAY",
  Week: "WEEK",
  Month: "MONTH",
  OneTime: "ONE_TIME",
} as const;
export type Period = (typeof Period)[keyof typeof Period] | (string & {});

export const periodSchema: EnumSchema<Period> = s.enumOf<Period>(Period);
