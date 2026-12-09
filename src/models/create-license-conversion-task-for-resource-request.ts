import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  licenseConversionContextSchema,
  type LicenseConversionContext,
} from "./license-conversion-context.js";

export type CreateLicenseConversionTaskForResourceRequest = {
  /** Amazon Resource Name (ARN) of the resource you are converting the license type for. */
  resourceArn: string;
  sourceLicenseContext: LicenseConversionContext;
  destinationLicenseContext: LicenseConversionContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLicenseConversionTaskForResourceRequestSchema: Schema<CreateLicenseConversionTaskForResourceRequest> =
  s.object<CreateLicenseConversionTaskForResourceRequest>(
    {
      resourceArn: s.string(),
      sourceLicenseContext: licenseConversionContextSchema,
      destinationLicenseContext: licenseConversionContextSchema,
      _keysMap: {
        resourceArn: "ResourceArn",
        sourceLicenseContext: "SourceLicenseContext",
        destinationLicenseContext: "DestinationLicenseContext",
      },
    },
    { additionalProperties: s.json() },
  );
