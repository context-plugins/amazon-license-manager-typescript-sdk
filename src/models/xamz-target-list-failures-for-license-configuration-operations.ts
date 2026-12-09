import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListFailuresForLicenseConfigurationOperations = {
  AwsLicenseManagerListFailuresForLicenseConfigurationOperations:
    "AWSLicenseManager.ListFailuresForLicenseConfigurationOperations",
} as const;
export type XAmzTargetListFailuresForLicenseConfigurationOperations =
  | (typeof XAmzTargetListFailuresForLicenseConfigurationOperations)[keyof typeof XAmzTargetListFailuresForLicenseConfigurationOperations]
  | (string & {});

export const xAmzTargetListFailuresForLicenseConfigurationOperationsSchema: EnumSchema<XAmzTargetListFailuresForLicenseConfigurationOperations> =
  s.enumOf<XAmzTargetListFailuresForLicenseConfigurationOperations>(
    XAmzTargetListFailuresForLicenseConfigurationOperations,
  );
