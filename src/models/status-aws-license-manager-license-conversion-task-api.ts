import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the license type conversion task. */
export const StatusAwsLicenseManagerLicenseConversionTaskApi = {
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
} as const;
export type StatusAwsLicenseManagerLicenseConversionTaskApi =
  | (typeof StatusAwsLicenseManagerLicenseConversionTaskApi)[keyof typeof StatusAwsLicenseManagerLicenseConversionTaskApi]
  | (string & {});

export const statusAwsLicenseManagerLicenseConversionTaskApiSchema: EnumSchema<StatusAwsLicenseManagerLicenseConversionTaskApi> =
  s.enumOf<StatusAwsLicenseManagerLicenseConversionTaskApi>(StatusAwsLicenseManagerLicenseConversionTaskApi);
