import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { checkoutTypeSchema, type CheckoutType } from "./checkout-type.js";
import { entitlementDataSchema, type EntitlementData } from "./entitlement-data.js";

export type CheckoutLicenseResponse = {
  /** Checkout type. */
  checkoutType?: CheckoutType;
  /** License consumption token. */
  licenseConsumptionToken?: string;
  /** Allowed license entitlements. */
  entitlementsAllowed?: EntitlementData[];
  /** Signed token. */
  signedToken?: string;
  /** Node ID. */
  nodeId?: string;
  /** Date and time at which the license checkout is issued. */
  issuedAt?: string;
  /** Date and time at which the license checkout expires. */
  expiration?: string;
  /** Amazon Resource Name (ARN) of the checkout license. */
  licenseArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const checkoutLicenseResponseSchema: Schema<CheckoutLicenseResponse> =
  s.object<CheckoutLicenseResponse>(
    {
      checkoutType: s.optional(s.lazy(() => checkoutTypeSchema)),
      licenseConsumptionToken: s.optional(s.string()),
      entitlementsAllowed: s.optional(s.array(s.lazy(() => entitlementDataSchema))),
      signedToken: s.optional(s.string()),
      nodeId: s.optional(s.string()),
      issuedAt: s.optional(s.string()),
      expiration: s.optional(s.string()),
      licenseArn: s.optional(s.string()),
      _keysMap: {
        checkoutType: "CheckoutType",
        licenseConsumptionToken: "LicenseConsumptionToken",
        entitlementsAllowed: "EntitlementsAllowed",
        signedToken: "SignedToken",
        nodeId: "NodeId",
        issuedAt: "IssuedAt",
        expiration: "Expiration",
        licenseArn: "LicenseArn",
      },
    },
    { additionalProperties: s.json() },
  );
