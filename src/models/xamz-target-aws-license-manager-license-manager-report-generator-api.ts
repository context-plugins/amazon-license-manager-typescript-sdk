import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApi = {
  AwsLicenseManagerCreateLicenseManagerReportGenerator:
    "AWSLicenseManager.CreateLicenseManagerReportGenerator",
} as const;
export type XAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApi =
  | (typeof XAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApi)[keyof typeof XAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApi]
  | (string & {});

export const xAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApiSchema: EnumSchema<XAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApi> =
  s.enumOf<XAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApi>(
    XAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApi,
  );
