import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** New status of the license configuration. */
export const LicenseConfigurationStatus = {
  Available: "AVAILABLE",
  Disabled: "DISABLED",
} as const;
export type LicenseConfigurationStatus =
  | (typeof LicenseConfigurationStatus)[keyof typeof LicenseConfigurationStatus]
  | (string & {});

export const licenseConfigurationStatusSchema: EnumSchema<LicenseConfigurationStatus> =
  s.enumOf<LicenseConfigurationStatus>(LicenseConfigurationStatus);
