import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLicenseConversionTask = {
  AwsLicenseManagerGetLicenseConversionTask: "AWSLicenseManager.GetLicenseConversionTask",
} as const;
export type XAmzTargetGetLicenseConversionTask =
  | (typeof XAmzTargetGetLicenseConversionTask)[keyof typeof XAmzTargetGetLicenseConversionTask]
  | (string & {});

export const xAmzTargetGetLicenseConversionTaskSchema: EnumSchema<XAmzTargetGetLicenseConversionTask> =
  s.enumOf<XAmzTargetGetLicenseConversionTask>(XAmzTargetGetLicenseConversionTask);
