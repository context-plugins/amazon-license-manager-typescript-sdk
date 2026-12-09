import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  licenseConfigurationStatusSchema,
  type LicenseConfigurationStatus,
} from "./license-configuration-status.js";
import { productInformationSchema, type ProductInformation } from "./product-information.js";

export type UpdateLicenseConfigurationRequest = {
  /** Amazon Resource Name (ARN) of the license configuration. */
  licenseConfigurationArn: string;
  /** New status of the license configuration. */
  licenseConfigurationStatus?: LicenseConfigurationStatus;
  /**
   * New license rule. The only rule that you can add after you create a license configuration is
   * licenseAffinityToHost.
   */
  licenseRules?: string[];
  /** New number of licenses managed by the license configuration. */
  licenseCount?: number;
  /** New hard limit of the number of available licenses. */
  licenseCountHardLimit?: boolean;
  /** New name of the license configuration. */
  name?: string;
  /** New description of the license configuration. */
  description?: string;
  /** New product information. */
  productInformationList?: ProductInformation[];
  /** When true, disassociates a resource when software is uninstalled. */
  disassociateWhenNotFound?: boolean;
  /** License configuration expiry time. */
  licenseExpiry?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLicenseConfigurationRequestSchema: Schema<UpdateLicenseConfigurationRequest> =
  s.object<UpdateLicenseConfigurationRequest>(
    {
      licenseConfigurationArn: s.string(),
      licenseConfigurationStatus: s.optional(s.lazy(() => licenseConfigurationStatusSchema)),
      licenseRules: s.optional(s.array(s.string())),
      licenseCount: s.optional(s.int()),
      licenseCountHardLimit: s.optional(s.boolean()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      productInformationList: s.optional(s.array(s.lazy(() => productInformationSchema))),
      disassociateWhenNotFound: s.optional(s.boolean()),
      licenseExpiry: s.optional(s.int()),
      _keysMap: {
        licenseConfigurationArn: "LicenseConfigurationArn",
        licenseConfigurationStatus: "LicenseConfigurationStatus",
        licenseRules: "LicenseRules",
        licenseCount: "LicenseCount",
        licenseCountHardLimit: "LicenseCountHardLimit",
        name: "Name",
        description: "Description",
        productInformationList: "ProductInformationList",
        disassociateWhenNotFound: "DisassociateWhenNotFound",
        licenseExpiry: "LicenseExpiry",
      },
    },
    { additionalProperties: s.json() },
  );
