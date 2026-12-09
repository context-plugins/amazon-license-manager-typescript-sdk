import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Dimension for which the licenses are counted. */
export const LicenseCountingTypeGetLicenseConfigurationResponse = {
  VCpu: "vCPU",
  Instance: "Instance",
  Core: "Core",
  Socket: "Socket",
} as const;
export type LicenseCountingTypeGetLicenseConfigurationResponse =
  | (typeof LicenseCountingTypeGetLicenseConfigurationResponse)[keyof typeof LicenseCountingTypeGetLicenseConfigurationResponse]
  | (string & {});

export const licenseCountingTypeGetLicenseConfigurationResponseSchema: EnumSchema<LicenseCountingTypeGetLicenseConfigurationResponse> =
  s.enumOf<LicenseCountingTypeGetLicenseConfigurationResponse>(
    LicenseCountingTypeGetLicenseConfigurationResponse,
  );
