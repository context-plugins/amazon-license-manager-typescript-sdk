import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AllowedOperation = {
  CreateGrant: "CreateGrant",
  CheckoutLicense: "CheckoutLicense",
  CheckoutBorrowLicense: "CheckoutBorrowLicense",
  CheckInLicense: "CheckInLicense",
  ExtendConsumptionLicense: "ExtendConsumptionLicense",
  ListPurchasedLicenses: "ListPurchasedLicenses",
  CreateToken: "CreateToken",
  ListReceivedLicenses: "ListReceivedLicenses",
} as const;
export type AllowedOperation = (typeof AllowedOperation)[keyof typeof AllowedOperation] | (string & {});

export const allowedOperationSchema: EnumSchema<AllowedOperation> =
  s.enumOf<AllowedOperation>(AllowedOperation);
