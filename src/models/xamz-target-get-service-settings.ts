import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetServiceSettings = {
  AwsLicenseManagerGetServiceSettings: "AWSLicenseManager.GetServiceSettings",
} as const;
export type XAmzTargetGetServiceSettings =
  | (typeof XAmzTargetGetServiceSettings)[keyof typeof XAmzTargetGetServiceSettings]
  | (string & {});

export const xAmzTargetGetServiceSettingsSchema: EnumSchema<XAmzTargetGetServiceSettings> =
  s.enumOf<XAmzTargetGetServiceSettings>(XAmzTargetGetServiceSettings);
