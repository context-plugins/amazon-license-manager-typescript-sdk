import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedDiscoveryInformationSchema,
  type AutomatedDiscoveryInformation,
} from "./automated-discovery-information.js";
import { consumedLicenseSummarySchema, type ConsumedLicenseSummary } from "./consumed-license-summary.js";
import {
  licenseCountingTypeLicenseConfigurationSchema,
  type LicenseCountingTypeLicenseConfiguration,
} from "./license-counting-type-license-configuration.js";
import { managedResourceSummarySchema, type ManagedResourceSummary } from "./managed-resource-summary.js";
import { productInformationSchema, type ProductInformation } from "./product-information.js";

export type LicenseConfiguration = {
  /** Unique ID of the license configuration. */
  licenseConfigurationId?: string;
  /** Amazon Resource Name (ARN) of the license configuration. */
  licenseConfigurationArn?: string;
  /** Name of the license configuration. */
  name?: string;
  /** Description of the license configuration. */
  description?: string;
  /** Dimension to use to track the license inventory. */
  licenseCountingType?: LicenseCountingTypeLicenseConfiguration;
  /** License rules. */
  licenseRules?: string[];
  /** Number of licenses managed by the license configuration. */
  licenseCount?: number;
  /** Number of available licenses as a hard limit. */
  licenseCountHardLimit?: boolean;
  /** When true, disassociates a resource when software is uninstalled. */
  disassociateWhenNotFound?: boolean;
  /** Number of licenses consumed. */
  consumedLicenses?: number;
  /** Status of the license configuration. */
  status?: string;
  /** Account ID of the license configuration's owner. */
  ownerAccountId?: string;
  /** Summaries for licenses consumed by various resources. */
  consumedLicenseSummaryList?: ConsumedLicenseSummary[];
  /** Summaries for managed resources. */
  managedResourceSummaryList?: ManagedResourceSummary[];
  /** Product information. */
  productInformationList?: ProductInformation[];
  automatedDiscoveryInformation?: AutomatedDiscoveryInformation;
  /** License configuration expiry time in Unix timestamp format. */
  licenseExpiry?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseConfigurationSchema: Schema<LicenseConfiguration> = s.object<LicenseConfiguration>(
  {
    licenseConfigurationId: s.optional(s.string()),
    licenseConfigurationArn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    licenseCountingType: s.optional(s.lazy(() => licenseCountingTypeLicenseConfigurationSchema)),
    licenseRules: s.optional(s.array(s.string())),
    licenseCount: s.optional(s.int()),
    licenseCountHardLimit: s.optional(s.boolean()),
    disassociateWhenNotFound: s.optional(s.boolean()),
    consumedLicenses: s.optional(s.int()),
    status: s.optional(s.string()),
    ownerAccountId: s.optional(s.string()),
    consumedLicenseSummaryList: s.optional(s.array(s.lazy(() => consumedLicenseSummarySchema))),
    managedResourceSummaryList: s.optional(s.array(s.lazy(() => managedResourceSummarySchema))),
    productInformationList: s.optional(s.array(s.lazy(() => productInformationSchema))),
    automatedDiscoveryInformation: s.optional(s.lazy(() => automatedDiscoveryInformationSchema)),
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
      disassociateWhenNotFound: "DisassociateWhenNotFound",
      consumedLicenses: "ConsumedLicenses",
      status: "Status",
      ownerAccountId: "OwnerAccountId",
      consumedLicenseSummaryList: "ConsumedLicenseSummaryList",
      managedResourceSummaryList: "ManagedResourceSummaryList",
      productInformationList: "ProductInformationList",
      automatedDiscoveryInformation: "AutomatedDiscoveryInformation",
      licenseExpiry: "LicenseExpiry",
    },
  },
  { additionalProperties: s.json() },
);
