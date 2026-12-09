import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedDiscoveryInformationSchema,
  type AutomatedDiscoveryInformation,
} from "./automated-discovery-information.js";
import { consumedLicenseSummarySchema, type ConsumedLicenseSummary } from "./consumed-license-summary.js";
import {
  licenseCountingTypeGetLicenseConfigurationResponseSchema,
  type LicenseCountingTypeGetLicenseConfigurationResponse,
} from "./license-counting-type-get-license-configuration-response.js";
import { managedResourceSummarySchema, type ManagedResourceSummary } from "./managed-resource-summary.js";
import { productInformationSchema, type ProductInformation } from "./product-information.js";
import { tagSchema, type Tag } from "./tag.js";

export type GetLicenseConfigurationResponse = {
  /** Unique ID for the license configuration. */
  licenseConfigurationId?: string;
  /** Amazon Resource Name (ARN) of the license configuration. */
  licenseConfigurationArn?: string;
  /** Name of the license configuration. */
  name?: string;
  /** Description of the license configuration. */
  description?: string;
  /** Dimension for which the licenses are counted. */
  licenseCountingType?: LicenseCountingTypeGetLicenseConfigurationResponse;
  /** License rules. */
  licenseRules?: string[];
  /** Number of available licenses. */
  licenseCount?: number;
  /** Sets the number of available licenses as a hard limit. */
  licenseCountHardLimit?: boolean;
  /** Number of licenses assigned to resources. */
  consumedLicenses?: number;
  /** License configuration status. */
  status?: string;
  /** Account ID of the owner of the license configuration. */
  ownerAccountId?: string;
  /** Summaries of the licenses consumed by resources. */
  consumedLicenseSummaryList?: ConsumedLicenseSummary[];
  /** Summaries of the managed resources. */
  managedResourceSummaryList?: ManagedResourceSummary[];
  /** Tags for the license configuration. */
  tags?: Tag[];
  /** Product information. */
  productInformationList?: ProductInformation[];
  automatedDiscoveryInformation?: AutomatedDiscoveryInformation;
  /** When true, disassociates a resource when software is uninstalled. */
  disassociateWhenNotFound?: boolean;
  /** License Expiry. */
  licenseExpiry?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLicenseConfigurationResponseSchema: Schema<GetLicenseConfigurationResponse> =
  s.object<GetLicenseConfigurationResponse>(
    {
      licenseConfigurationId: s.optional(s.string()),
      licenseConfigurationArn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      licenseCountingType: s.optional(s.lazy(() => licenseCountingTypeGetLicenseConfigurationResponseSchema)),
      licenseRules: s.optional(s.array(s.string())),
      licenseCount: s.optional(s.int()),
      licenseCountHardLimit: s.optional(s.boolean()),
      consumedLicenses: s.optional(s.int()),
      status: s.optional(s.string()),
      ownerAccountId: s.optional(s.string()),
      consumedLicenseSummaryList: s.optional(s.array(s.lazy(() => consumedLicenseSummarySchema))),
      managedResourceSummaryList: s.optional(s.array(s.lazy(() => managedResourceSummarySchema))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      productInformationList: s.optional(s.array(s.lazy(() => productInformationSchema))),
      automatedDiscoveryInformation: s.optional(s.lazy(() => automatedDiscoveryInformationSchema)),
      disassociateWhenNotFound: s.optional(s.boolean()),
      licenseExpiry: s.optional(s.int()),
      _keysMap: {
        licenseConfigurationId: "LicenseConfigurationId",
        licenseConfigurationArn: "LicenseConfigurationArn",
        name: "Name",
        description: "Description",
        licenseCountingType: "LicenseCountingType",
        licenseRules: "LicenseRules",
        licenseCount: "LicenseCount",
        licenseCountHardLimit: "LicenseCountHardLimit",
        consumedLicenses: "ConsumedLicenses",
        status: "Status",
        ownerAccountId: "OwnerAccountId",
        consumedLicenseSummaryList: "ConsumedLicenseSummaryList",
        managedResourceSummaryList: "ManagedResourceSummaryList",
        tags: "Tags",
        productInformationList: "ProductInformationList",
        automatedDiscoveryInformation: "AutomatedDiscoveryInformation",
        disassociateWhenNotFound: "DisassociateWhenNotFound",
        licenseExpiry: "LicenseExpiry",
      },
    },
    { additionalProperties: s.json() },
  );
