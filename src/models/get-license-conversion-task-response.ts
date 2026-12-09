import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  licenseConversionContextSchema,
  type LicenseConversionContext,
} from "./license-conversion-context.js";
import {
  statusAwsLicenseManagerLicenseConversionTaskApiSchema,
  type StatusAwsLicenseManagerLicenseConversionTaskApi,
} from "./status-aws-license-manager-license-conversion-task-api.js";

export type GetLicenseConversionTaskResponse = {
  /** ID of the license type conversion task. */
  licenseConversionTaskId?: string;
  /**
   * Amazon Resource Names (ARN) of the resources the license conversion task is associated with.
   */
  resourceArn?: string;
  sourceLicenseContext?: LicenseConversionContext;
  destinationLicenseContext?: LicenseConversionContext;
  /** The status message for the conversion task. */
  statusMessage?: string;
  /** Status of the license type conversion task. */
  status?: StatusAwsLicenseManagerLicenseConversionTaskApi;
  /** Time at which the license type conversion task was started . */
  startTime?: Date;
  /** Amount of time to complete the license type conversion. */
  licenseConversionTime?: Date;
  /** Time at which the license type conversion task was completed. */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLicenseConversionTaskResponseSchema: Schema<GetLicenseConversionTaskResponse> =
  s.object<GetLicenseConversionTaskResponse>(
    {
      licenseConversionTaskId: s.optional(s.string()),
      resourceArn: s.optional(s.string()),
      sourceLicenseContext: s.optional(s.lazy(() => licenseConversionContextSchema)),
      destinationLicenseContext: s.optional(s.lazy(() => licenseConversionContextSchema)),
      statusMessage: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsLicenseManagerLicenseConversionTaskApiSchema)),
      startTime: s.optional(s.dateTime()),
      licenseConversionTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      _keysMap: {
        licenseConversionTaskId: "LicenseConversionTaskId",
        resourceArn: "ResourceArn",
        sourceLicenseContext: "SourceLicenseContext",
        destinationLicenseContext: "DestinationLicenseContext",
        statusMessage: "StatusMessage",
        status: "Status",
        startTime: "StartTime",
        licenseConversionTime: "LicenseConversionTime",
        endTime: "EndTime",
      },
    },
    { additionalProperties: s.json() },
  );
