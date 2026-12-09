import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLicenseManagerReportGenerators = {
  AwsLicenseManagerListLicenseManagerReportGenerators: "AWSLicenseManager.ListLicenseManagerReportGenerators",
} as const;
export type XAmzTargetListLicenseManagerReportGenerators =
  | (typeof XAmzTargetListLicenseManagerReportGenerators)[keyof typeof XAmzTargetListLicenseManagerReportGenerators]
  | (string & {});

export const xAmzTargetListLicenseManagerReportGeneratorsSchema: EnumSchema<XAmzTargetListLicenseManagerReportGenerators> =
  s.enumOf<XAmzTargetListLicenseManagerReportGenerators>(XAmzTargetListLicenseManagerReportGenerators);
