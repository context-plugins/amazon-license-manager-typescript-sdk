import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Dimension used to track the license inventory. */
export const LicenseCountingType = {
  VCpu: "vCPU",
  Instance: "Instance",
  Core: "Core",
  Socket: "Socket",
} as const;
export type LicenseCountingType =
  | (typeof LicenseCountingType)[keyof typeof LicenseCountingType]
  | (string & {});

export const licenseCountingTypeSchema: EnumSchema<LicenseCountingType> =
  s.enumOf<LicenseCountingType>(LicenseCountingType);
