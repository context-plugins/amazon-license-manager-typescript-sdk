import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  consumptionConfigurationSchema,
  type ConsumptionConfiguration,
} from "./consumption-configuration.js";
import { datetimeRangeSchema, type DatetimeRange } from "./datetime-range.js";
import { entitlementSchema, type Entitlement } from "./entitlement.js";
import { issuerSchema, type Issuer } from "./issuer.js";
import { metadataSchema, type Metadata } from "./metadata.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateLicenseRequest = {
  /** License name. */
  licenseName: string;
  /** Product name. */
  productName: string;
  /** Product SKU. */
  productSku: string;
  issuer: Issuer;
  /** Home Region for the license. */
  homeRegion: string;
  validity: DatetimeRange;
  /** License entitlements. */
  entitlements: Entitlement[];
  /** License beneficiary. */
  beneficiary: string;
  consumptionConfiguration: ConsumptionConfiguration;
  /** Information about the license. */
  licenseMetadata?: Metadata[];
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken: string;
  /**
   * Tags to add to the license. For more information about tagging support in License Manager, see
   * the TagResource operation.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLicenseRequestSchema: Schema<CreateLicenseRequest> = s.object<CreateLicenseRequest>(
  {
    licenseName: s.string(),
    productName: s.string(),
    productSku: s.string(),
    issuer: issuerSchema,
    homeRegion: s.string(),
    validity: datetimeRangeSchema,
    entitlements: s.array(s.lazy(() => entitlementSchema)),
    beneficiary: s.string(),
    consumptionConfiguration: consumptionConfigurationSchema,
    licenseMetadata: s.optional(s.array(s.lazy(() => metadataSchema))),
    clientToken: s.string(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      licenseName: "LicenseName",
      productName: "ProductName",
      productSku: "ProductSKU",
      issuer: "Issuer",
      homeRegion: "HomeRegion",
      validity: "Validity",
      entitlements: "Entitlements",
      beneficiary: "Beneficiary",
      consumptionConfiguration: "ConsumptionConfiguration",
      licenseMetadata: "LicenseMetadata",
      clientToken: "ClientToken",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
