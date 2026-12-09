import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListReceivedLicensesForOrganization = {
  AwsLicenseManagerListReceivedLicensesForOrganization:
    "AWSLicenseManager.ListReceivedLicensesForOrganization",
} as const;
export type XAmzTargetListReceivedLicensesForOrganization =
  | (typeof XAmzTargetListReceivedLicensesForOrganization)[keyof typeof XAmzTargetListReceivedLicensesForOrganization]
  | (string & {});

export const xAmzTargetListReceivedLicensesForOrganizationSchema: EnumSchema<XAmzTargetListReceivedLicensesForOrganization> =
  s.enumOf<XAmzTargetListReceivedLicensesForOrganization>(XAmzTargetListReceivedLicensesForOrganization);
