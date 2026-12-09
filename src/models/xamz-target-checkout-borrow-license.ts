import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCheckoutBorrowLicense = {
  AwsLicenseManagerCheckoutBorrowLicense: "AWSLicenseManager.CheckoutBorrowLicense",
} as const;
export type XAmzTargetCheckoutBorrowLicense =
  | (typeof XAmzTargetCheckoutBorrowLicense)[keyof typeof XAmzTargetCheckoutBorrowLicense]
  | (string & {});

export const xAmzTargetCheckoutBorrowLicenseSchema: EnumSchema<XAmzTargetCheckoutBorrowLicense> =
  s.enumOf<XAmzTargetCheckoutBorrowLicense>(XAmzTargetCheckoutBorrowLicense);
