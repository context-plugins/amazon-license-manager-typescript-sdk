import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateServiceSettings = {
  AwsLicenseManagerUpdateServiceSettings: "AWSLicenseManager.UpdateServiceSettings",
} as const;
export type XAmzTargetUpdateServiceSettings =
  | (typeof XAmzTargetUpdateServiceSettings)[keyof typeof XAmzTargetUpdateServiceSettings]
  | (string & {});

export const xAmzTargetUpdateServiceSettingsSchema: EnumSchema<XAmzTargetUpdateServiceSettings> =
  s.enumOf<XAmzTargetUpdateServiceSettings>(XAmzTargetUpdateServiceSettings);
