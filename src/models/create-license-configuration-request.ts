import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseCountingTypeSchema, type LicenseCountingType } from "./license-counting-type.js";
import { productInformationSchema, type ProductInformation } from "./product-information.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateLicenseConfigurationRequest = {
  /** Name of the license configuration. */
  name: string;
  /** Description of the license configuration. */
  description?: string;
  /** Dimension used to track the license inventory. */
  licenseCountingType: LicenseCountingType;
  /** Number of licenses managed by the license configuration. */
  licenseCount?: number;
  /**
   * Indicates whether hard or soft license enforcement is used. Exceeding a hard limit blocks the
   * launch of new instances.
   */
  licenseCountHardLimit?: boolean;
  /**
   * License rules. The syntax is #name=value (for example, #allowedTenancy=EC2-DedicatedHost). The
   * available rules vary by dimension, as follows. Cores dimension: allowedTenancy |
   * licenseAffinityToHost | maximumCores | minimumCores Instances dimension: allowedTenancy |
   * maximumVcpus | minimumVcpus Sockets dimension: allowedTenancy | licenseAffinityToHost |
   * maximumSockets | minimumSockets vCPUs dimension: allowedTenancy | honorVcpuOptimization |
   * maximumVcpus | minimumVcpus The unit for licenseAffinityToHost is days and the range is 1 to
   * 180. The possible values for allowedTenancy are EC2-Default, EC
   */
  licenseRules?: string[];
  /** Tags to add to the license configuration. */
  tags?: Tag[];
  /** When true, disassociates a resource when software is uninstalled. */
  disassociateWhenNotFound?: boolean;
  /** Product information. */
  productInformationList?: ProductInformation[];
  /** License configuration expiry. */
  licenseExpiry?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLicenseConfigurationRequestSchema: Schema<CreateLicenseConfigurationRequest> =
  s.object<CreateLicenseConfigurationRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      licenseCountingType: licenseCountingTypeSchema,
      licenseCount: s.optional(s.int()),
      licenseCountHardLimit: s.optional(s.boolean()),
      licenseRules: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      disassociateWhenNotFound: s.optional(s.boolean()),
      productInformationList: s.optional(s.array(s.lazy(() => productInformationSchema))),
      licenseExpiry: s.optional(s.int()),
      _keysMap: {
        name: "Name",
        description: "Description",
        licenseCountingType: "LicenseCountingType",
        licenseCount: "LicenseCount",
        licenseCountHardLimit: "LicenseCountHardLimit",
        licenseRules: "LicenseRules",
        tags: "Tags",
        disassociateWhenNotFound: "DisassociateWhenNotFound",
        productInformationList: "ProductInformationList",
        licenseExpiry: "LicenseExpiry",
      },
    },
    { additionalProperties: s.json() },
  );
