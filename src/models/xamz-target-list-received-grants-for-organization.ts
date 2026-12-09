import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListReceivedGrantsForOrganization = {
  AwsLicenseManagerListReceivedGrantsForOrganization: "AWSLicenseManager.ListReceivedGrantsForOrganization",
} as const;
export type XAmzTargetListReceivedGrantsForOrganization =
  | (typeof XAmzTargetListReceivedGrantsForOrganization)[keyof typeof XAmzTargetListReceivedGrantsForOrganization]
  | (string & {});

export const xAmzTargetListReceivedGrantsForOrganizationSchema: EnumSchema<XAmzTargetListReceivedGrantsForOrganization> =
  s.enumOf<XAmzTargetListReceivedGrantsForOrganization>(XAmzTargetListReceivedGrantsForOrganization);
