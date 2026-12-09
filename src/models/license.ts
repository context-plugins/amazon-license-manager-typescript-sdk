import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  consumptionConfigurationSchema,
  type ConsumptionConfiguration,
} from "./consumption-configuration.js";
import { datetimeRangeSchema, type DatetimeRange } from "./datetime-range.js";
import { entitlementSchema, type Entitlement } from "./entitlement.js";
import { issuerDetailsSchema, type IssuerDetails } from "./issuer-details.js";
import { metadataSchema, type Metadata } from "./metadata.js";
import {
  statusAwsLicenseManagerLicenseApiSchema,
  type StatusAwsLicenseManagerLicenseApi,
} from "./status-aws-license-manager-license-api.js";

export type License = {
  /** Amazon Resource Name (ARN) of the license. */
  licenseArn?: string;
  /** License name. */
  licenseName?: string;
  /** Product name. */
  productName?: string;
  /** Product SKU. */
  productSku?: string;
  issuer?: IssuerDetails;
  /** Home Region of the license. */
  homeRegion?: string;
  /** License status. */
  status?: StatusAwsLicenseManagerLicenseApi;
  validity?: DatetimeRange;
  /** License beneficiary. */
  beneficiary?: string;
  /** License entitlements. */
  entitlements?: Entitlement[];
  consumptionConfiguration?: ConsumptionConfiguration;
  /** License metadata. */
  licenseMetadata?: Metadata[];
  /** License creation time. */
  createTime?: string;
  /** License version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseSchema: Schema<License> = s.object<License>(
  {
    licenseArn: s.optional(s.string()),
    licenseName: s.optional(s.string()),
    productName: s.optional(s.string()),
    productSku: s.optional(s.string()),
    issuer: s.optional(s.lazy(() => issuerDetailsSchema)),
    homeRegion: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsLicenseManagerLicenseApiSchema)),
    validity: s.optional(s.lazy(() => datetimeRangeSchema)),
    beneficiary: s.optional(s.string()),
    entitlements: s.optional(s.array(s.lazy(() => entitlementSchema))),
    consumptionConfiguration: s.optional(s.lazy(() => consumptionConfigurationSchema)),
    licenseMetadata: s.optional(s.array(s.lazy(() => metadataSchema))),
    createTime: s.optional(s.string()),
    version: s.optional(s.string()),
    _keysMap: {
      licenseArn: "LicenseArn",
      licenseName: "LicenseName",
      productName: "ProductName",
      productSku: "ProductSKU",
      issuer: "Issuer",
      homeRegion: "HomeRegion",
      status: "Status",
      validity: "Validity",
      beneficiary: "Beneficiary",
      entitlements: "Entitlements",
      consumptionConfiguration: "ConsumptionConfiguration",
      licenseMetadata: "LicenseMetadata",
      createTime: "CreateTime",
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
