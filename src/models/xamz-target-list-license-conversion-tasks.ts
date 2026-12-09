import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLicenseConversionTasks = {
  AwsLicenseManagerListLicenseConversionTasks: "AWSLicenseManager.ListLicenseConversionTasks",
} as const;
export type XAmzTargetListLicenseConversionTasks =
  | (typeof XAmzTargetListLicenseConversionTasks)[keyof typeof XAmzTargetListLicenseConversionTasks]
  | (string & {});

export const xAmzTargetListLicenseConversionTasksSchema: EnumSchema<XAmzTargetListLicenseConversionTasks> =
  s.enumOf<XAmzTargetListLicenseConversionTasks>(XAmzTargetListLicenseConversionTasks);
