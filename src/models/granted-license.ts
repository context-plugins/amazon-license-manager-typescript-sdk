import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  consumptionConfigurationSchema,
  type ConsumptionConfiguration,
} from "./consumption-configuration.js";
import { datetimeRangeSchema, type DatetimeRange } from "./datetime-range.js";
import {
  entitlementAwsLicenseManagerOperationsApiSchema,
  type EntitlementAwsLicenseManagerOperationsApi,
} from "./entitlement-aws-license-manager-operations-api.js";
import { issuerDetailsSchema, type IssuerDetails } from "./issuer-details.js";
import { metadataSchema, type Metadata } from "./metadata.js";
import { receivedMetadataSchema, type ReceivedMetadata } from "./received-metadata.js";
import { statusGrantedLicenseSchema, type StatusGrantedLicense } from "./status-granted-license.js";

export type GrantedLicense = {
  /** Amazon Resource Name (ARN) of the license. */
  licenseArn?: string;
  /** License name. */
  licenseName?: string;
  /** Product name. */
  productName?: string;
  /** Product SKU. */
  productSku?: string;
  issuer?: IssuerDetails;
  /** Home Region of the granted license. */
  homeRegion?: string;
  /** Granted license status. */
  status?: StatusGrantedLicense;
  validity?: DatetimeRange;
  /** Granted license beneficiary. */
  beneficiary?: string;
  /** License entitlements. */
  entitlements?: EntitlementAwsLicenseManagerOperationsApi[];
  consumptionConfiguration?: ConsumptionConfiguration;
  /** Granted license metadata. */
  licenseMetadata?: Metadata[];
  /** Creation time of the granted license. */
  createTime?: string;
  /** Version of the granted license. */
  version?: string;
  receivedMetadata?: ReceivedMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const grantedLicenseSchema: Schema<GrantedLicense> = s.object<GrantedLicense>(
  {
    licenseArn: s.optional(s.string()),
    licenseName: s.optional(s.string()),
    productName: s.optional(s.string()),
    productSku: s.optional(s.string()),
    issuer: s.optional(s.lazy(() => issuerDetailsSchema)),
    homeRegion: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusGrantedLicenseSchema)),
    validity: s.optional(s.lazy(() => datetimeRangeSchema)),
    beneficiary: s.optional(s.string()),
    entitlements: s.optional(s.array(s.lazy(() => entitlementAwsLicenseManagerOperationsApiSchema))),
    consumptionConfiguration: s.optional(s.lazy(() => consumptionConfigurationSchema)),
    licenseMetadata: s.optional(s.array(s.lazy(() => metadataSchema))),
    createTime: s.optional(s.string()),
    version: s.optional(s.string()),
    receivedMetadata: s.optional(s.lazy(() => receivedMetadataSchema)),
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
      receivedMetadata: "ReceivedMetadata",
    },
  },
  { additionalProperties: s.json() },
);
