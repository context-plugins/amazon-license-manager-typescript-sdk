import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateLicenseManagerReportGenerator = {
  AwsLicenseManagerUpdateLicenseManagerReportGenerator:
    "AWSLicenseManager.UpdateLicenseManagerReportGenerator",
} as const;
export type XAmzTargetUpdateLicenseManagerReportGenerator =
  | (typeof XAmzTargetUpdateLicenseManagerReportGenerator)[keyof typeof XAmzTargetUpdateLicenseManagerReportGenerator]
  | (string & {});

export const xAmzTargetUpdateLicenseManagerReportGeneratorSchema: EnumSchema<XAmzTargetUpdateLicenseManagerReportGenerator> =
  s.enumOf<XAmzTargetUpdateLicenseManagerReportGenerator>(XAmzTargetUpdateLicenseManagerReportGenerator);
