import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLicenseManagerReportGenerator = {
  AwsLicenseManagerGetLicenseManagerReportGenerator: "AWSLicenseManager.GetLicenseManagerReportGenerator",
} as const;
export type XAmzTargetGetLicenseManagerReportGenerator =
  | (typeof XAmzTargetGetLicenseManagerReportGenerator)[keyof typeof XAmzTargetGetLicenseManagerReportGenerator]
  | (string & {});

export const xAmzTargetGetLicenseManagerReportGeneratorSchema: EnumSchema<XAmzTargetGetLicenseManagerReportGenerator> =
  s.enumOf<XAmzTargetGetLicenseManagerReportGenerator>(XAmzTargetGetLicenseManagerReportGenerator);
