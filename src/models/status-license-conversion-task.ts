import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the conversion task. */
export const StatusLicenseConversionTask = {
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
} as const;
export type StatusLicenseConversionTask =
  | (typeof StatusLicenseConversionTask)[keyof typeof StatusLicenseConversionTask]
  | (string & {});

export const statusLicenseConversionTaskSchema: EnumSchema<StatusLicenseConversionTask> =
  s.enumOf<StatusLicenseConversionTask>(StatusLicenseConversionTask);
