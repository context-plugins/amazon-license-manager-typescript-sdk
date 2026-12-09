import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const GrantedOperation = {
  CreateGrant: "CreateGrant",
  CheckoutLicense: "CheckoutLicense",
  CheckoutBorrowLicense: "CheckoutBorrowLicense",
  CheckInLicense: "CheckInLicense",
  ExtendConsumptionLicense: "ExtendConsumptionLicense",
  ListPurchasedLicenses: "ListPurchasedLicenses",
  CreateToken: "CreateToken",
  ListReceivedLicenses: "ListReceivedLicenses",
} as const;
export type GrantedOperation = (typeof GrantedOperation)[keyof typeof GrantedOperation] | (string & {});

export const grantedOperationSchema: EnumSchema<GrantedOperation> =
  s.enumOf<GrantedOperation>(GrantedOperation);
