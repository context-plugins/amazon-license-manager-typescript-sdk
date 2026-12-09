import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteLicenseManagerReportGenerator = {
  AwsLicenseManagerDeleteLicenseManagerReportGenerator:
    "AWSLicenseManager.DeleteLicenseManagerReportGenerator",
} as const;
export type XAmzTargetDeleteLicenseManagerReportGenerator =
  | (typeof XAmzTargetDeleteLicenseManagerReportGenerator)[keyof typeof XAmzTargetDeleteLicenseManagerReportGenerator]
  | (string & {});

export const xAmzTargetDeleteLicenseManagerReportGeneratorSchema: EnumSchema<XAmzTargetDeleteLicenseManagerReportGenerator> =
  s.enumOf<XAmzTargetDeleteLicenseManagerReportGenerator>(XAmzTargetDeleteLicenseManagerReportGenerator);
