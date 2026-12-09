import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entitlementDataSchema, type EntitlementData } from "./entitlement-data.js";
import { metadataSchema, type Metadata } from "./metadata.js";

export type CheckoutBorrowLicenseResponse = {
  /** Amazon Resource Name (ARN) of the license. */
  licenseArn?: string;
  /** License consumption token. */
  licenseConsumptionToken?: string;
  /** Allowed license entitlements. */
  entitlementsAllowed?: EntitlementData[];
  /** Node ID. */
  nodeId?: string;
  /** Signed token. */
  signedToken?: string;
  /** Date and time at which the license checkout is issued. */
  issuedAt?: string;
  /** Date and time at which the license checkout expires. */
  expiration?: string;
  /** Information about constraints. */
  checkoutMetadata?: Metadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const checkoutBorrowLicenseResponseSchema: Schema<CheckoutBorrowLicenseResponse> =
  s.object<CheckoutBorrowLicenseResponse>(
    {
      licenseArn: s.optional(s.string()),
      licenseConsumptionToken: s.optional(s.string()),
      entitlementsAllowed: s.optional(s.array(s.lazy(() => entitlementDataSchema))),
      nodeId: s.optional(s.string()),
      signedToken: s.optional(s.string()),
      issuedAt: s.optional(s.string()),
      expiration: s.optional(s.string()),
      checkoutMetadata: s.optional(s.array(s.lazy(() => metadataSchema))),
      _keysMap: {
        licenseArn: "LicenseArn",
        licenseConsumptionToken: "LicenseConsumptionToken",
        entitlementsAllowed: "EntitlementsAllowed",
        nodeId: "NodeId",
        signedToken: "SignedToken",
        issuedAt: "IssuedAt",
        expiration: "Expiration",
        checkoutMetadata: "CheckoutMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
