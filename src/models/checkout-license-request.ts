import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { checkoutTypeSchema, type CheckoutType } from "./checkout-type.js";
import { entitlementDataSchema, type EntitlementData } from "./entitlement-data.js";

export type CheckoutLicenseRequest = {
  /** Product SKU. */
  productSku: string;
  /** Checkout type. */
  checkoutType: CheckoutType;
  /** Key fingerprint identifying the license. */
  keyFingerprint: string;
  /** License entitlements. */
  entitlements: EntitlementData[];
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken: string;
  /** License beneficiary. */
  beneficiary?: string;
  /** Node ID. */
  nodeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const checkoutLicenseRequestSchema: Schema<CheckoutLicenseRequest> = s.object<CheckoutLicenseRequest>(
  {
    productSku: s.string(),
    checkoutType: checkoutTypeSchema,
    keyFingerprint: s.string(),
    entitlements: s.array(s.lazy(() => entitlementDataSchema)),
    clientToken: s.string(),
    beneficiary: s.optional(s.string()),
    nodeId: s.optional(s.string()),
    _keysMap: {
      productSku: "ProductSKU",
      checkoutType: "CheckoutType",
      keyFingerprint: "KeyFingerprint",
      entitlements: "Entitlements",
      clientToken: "ClientToken",
      beneficiary: "Beneficiary",
      nodeId: "NodeId",
    },
  },
  { additionalProperties: s.json() },
);
