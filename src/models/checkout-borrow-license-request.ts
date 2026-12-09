import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entitlementDataSchema, type EntitlementData } from "./entitlement-data.js";
import { metadataSchema, type Metadata } from "./metadata.js";

export type CheckoutBorrowLicenseRequest = {
  /**
   * Amazon Resource Name (ARN) of the license. The license must use the borrow consumption
   * configuration.
   */
  licenseArn: string;
  /** License entitlements. Partial checkouts are not supported. */
  entitlements: EntitlementData[];
  /**
   * Digital signature method. The possible value is JSON Web Signature (JWS) algorithm PS384. For
   * more information, see RFC 7518 Digital Signature with RSASSA-PSS.
   *
   * @default "JWT_PS384"
   */
  digitalSignatureMethod?: "JWT_PS384";
  /** Node ID. */
  nodeId?: string;
  /** Information about constraints. */
  checkoutMetadata?: Metadata[];
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const checkoutBorrowLicenseRequestSchema: Schema<CheckoutBorrowLicenseRequest> =
  s.object<CheckoutBorrowLicenseRequest>(
    {
      licenseArn: s.string(),
      entitlements: s.array(s.lazy(() => entitlementDataSchema)),
      digitalSignatureMethod: s.defaulted(s.literal("JWT_PS384"), "JWT_PS384"),
      nodeId: s.optional(s.string()),
      checkoutMetadata: s.optional(s.array(s.lazy(() => metadataSchema))),
      clientToken: s.string(),
      _keysMap: {
        licenseArn: "LicenseArn",
        entitlements: "Entitlements",
        digitalSignatureMethod: "DigitalSignatureMethod",
        nodeId: "NodeId",
        checkoutMetadata: "CheckoutMetadata",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
