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
import { issuerSchema, type Issuer } from "./issuer.js";
import { metadataSchema, type Metadata } from "./metadata.js";
import { statusAvailableSchema, type StatusAvailable } from "./status-available.js";

export type CreateLicenseVersionRequest = {
  /** Amazon Resource Name (ARN) of the license. */
  licenseArn: string;
  /** License name. */
  licenseName: string;
  /** Product name. */
  productName: string;
  issuer: Issuer;
  /** Home Region of the license. */
  homeRegion: string;
  validity: DatetimeRange;
  /** Information about the license. */
  licenseMetadata?: Metadata[];
  /** License entitlements. */
  entitlements: EntitlementAwsLicenseManagerOperationsApi[];
  consumptionConfiguration: ConsumptionConfiguration;
  /** License status. */
  status: StatusAvailable;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken: string;
  /** Current version of the license. */
  sourceVersion?: string;
  /**
   * Specifies whether to reset the license usage for the new license version. If you don't specify
   * a value, the license usage is not reset.
   */
  resetUsage?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLicenseVersionRequestSchema: Schema<CreateLicenseVersionRequest> =
  s.object<CreateLicenseVersionRequest>(
    {
      licenseArn: s.string(),
      licenseName: s.string(),
      productName: s.string(),
      issuer: issuerSchema,
      homeRegion: s.string(),
      validity: datetimeRangeSchema,
      licenseMetadata: s.optional(s.array(s.lazy(() => metadataSchema))),
      entitlements: s.array(s.lazy(() => entitlementAwsLicenseManagerOperationsApiSchema)),
      consumptionConfiguration: consumptionConfigurationSchema,
      status: statusAvailableSchema,
      clientToken: s.string(),
      sourceVersion: s.optional(s.string()),
      resetUsage: s.optional(s.boolean()),
      _keysMap: {
        licenseArn: "LicenseArn",
        licenseName: "LicenseName",
        productName: "ProductName",
        issuer: "Issuer",
        homeRegion: "HomeRegion",
        validity: "Validity",
        licenseMetadata: "LicenseMetadata",
        entitlements: "Entitlements",
        consumptionConfiguration: "ConsumptionConfiguration",
        status: "Status",
        clientToken: "ClientToken",
        sourceVersion: "SourceVersion",
        resetUsage: "ResetUsage",
      },
    },
    { additionalProperties: s.json() },
  );
