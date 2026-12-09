import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  licenseConversionContextSchema,
  type LicenseConversionContext,
} from "./license-conversion-context.js";
import {
  statusLicenseConversionTaskSchema,
  type StatusLicenseConversionTask,
} from "./status-license-conversion-task.js";

export type LicenseConversionTask = {
  /** The ID of the license type conversion task. */
  licenseConversionTaskId?: string;
  /**
   * The Amazon Resource Name (ARN) of the resource associated with the license type conversion
   * task.
   */
  resourceArn?: string;
  sourceLicenseContext?: LicenseConversionContext;
  destinationLicenseContext?: LicenseConversionContext;
  /** The status of the conversion task. */
  status?: StatusLicenseConversionTask;
  /** The status message for the conversion task. */
  statusMessage?: string;
  /** The time the conversion task was started at. */
  startTime?: Date;
  /** The time the usage operation value of the resource was changed. */
  licenseConversionTime?: Date;
  /** The time the conversion task was completed. */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseConversionTaskSchema: Schema<LicenseConversionTask> = s.object<LicenseConversionTask>(
  {
    licenseConversionTaskId: s.optional(s.string()),
    resourceArn: s.optional(s.string()),
    sourceLicenseContext: s.optional(s.lazy(() => licenseConversionContextSchema)),
    destinationLicenseContext: s.optional(s.lazy(() => licenseConversionContextSchema)),
    status: s.optional(s.lazy(() => statusLicenseConversionTaskSchema)),
    statusMessage: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    licenseConversionTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    _keysMap: {
      licenseConversionTaskId: "LicenseConversionTaskId",
      resourceArn: "ResourceArn",
      sourceLicenseContext: "SourceLicenseContext",
      destinationLicenseContext: "DestinationLicenseContext",
      status: "Status",
      statusMessage: "StatusMessage",
      startTime: "StartTime",
      licenseConversionTime: "LicenseConversionTime",
      endTime: "EndTime",
    },
  },
  { additionalProperties: s.json() },
);
