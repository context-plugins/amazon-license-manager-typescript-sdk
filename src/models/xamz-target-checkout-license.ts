import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCheckoutLicense = {
  AwsLicenseManagerCheckoutLicense: "AWSLicenseManager.CheckoutLicense",
} as const;
export type XAmzTargetCheckoutLicense =
  | (typeof XAmzTargetCheckoutLicense)[keyof typeof XAmzTargetCheckoutLicense]
  | (string & {});

export const xAmzTargetCheckoutLicenseSchema: EnumSchema<XAmzTargetCheckoutLicense> =
  s.enumOf<XAmzTargetCheckoutLicense>(XAmzTargetCheckoutLicense);
