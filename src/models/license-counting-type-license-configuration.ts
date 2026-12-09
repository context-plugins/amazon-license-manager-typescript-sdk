import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Dimension to use to track the license inventory. */
export const LicenseCountingTypeLicenseConfiguration = {
  VCpu: "vCPU",
  Instance: "Instance",
  Core: "Core",
  Socket: "Socket",
} as const;
export type LicenseCountingTypeLicenseConfiguration =
  | (typeof LicenseCountingTypeLicenseConfiguration)[keyof typeof LicenseCountingTypeLicenseConfiguration]
  | (string & {});

export const licenseCountingTypeLicenseConfigurationSchema: EnumSchema<LicenseCountingTypeLicenseConfiguration> =
  s.enumOf<LicenseCountingTypeLicenseConfiguration>(LicenseCountingTypeLicenseConfiguration);
