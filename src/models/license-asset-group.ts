import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  licenseAssetGroupConfigurationSchema,
  type LicenseAssetGroupConfiguration,
} from "./license-asset-group-configuration.js";
import {
  licenseAssetGroupPropertySchema,
  type LicenseAssetGroupProperty,
} from "./license-asset-group-property.js";
import {
  statusAwsLicenseManagerLicenseAssetGroupApiSchema,
  type StatusAwsLicenseManagerLicenseAssetGroupApi,
} from "./status-aws-license-manager-license-asset-group-api.js";

export type LicenseAssetGroup = {
  /** License asset group name. */
  name: string;
  /** License asset group description. */
  description?: string;
  /** License asset group configurations. */
  licenseAssetGroupConfigurations?: LicenseAssetGroupConfiguration[];
  /** ARNs of associated license asset rulesets. */
  associatedLicenseAssetRulesetArNs: string[];
  /** License asset group properties. */
  properties?: LicenseAssetGroupProperty[];
  /** Amazon Resource Name (ARN) of the license asset group. */
  licenseAssetGroupArn: string;
  /** License asset group status. */
  status: StatusAwsLicenseManagerLicenseAssetGroupApi;
  /** License asset group status message. */
  statusMessage?: string;
  /** Latest usage analysis time. */
  latestUsageAnalysisTime?: Date;
  /** Latest resource discovery time. */
  latestResourceDiscoveryTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseAssetGroupSchema: Schema<LicenseAssetGroup> = s.object<LicenseAssetGroup>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    licenseAssetGroupConfigurations: s.optional(s.array(s.lazy(() => licenseAssetGroupConfigurationSchema))),
    associatedLicenseAssetRulesetArNs: s.array(s.string()),
    properties: s.optional(s.array(s.lazy(() => licenseAssetGroupPropertySchema))),
    licenseAssetGroupArn: s.string(),
    status: statusAwsLicenseManagerLicenseAssetGroupApiSchema,
    statusMessage: s.optional(s.string()),
    latestUsageAnalysisTime: s.optional(s.dateTime()),
    latestResourceDiscoveryTime: s.optional(s.dateTime()),
    _keysMap: {
      name: "Name",
      description: "Description",
      licenseAssetGroupConfigurations: "LicenseAssetGroupConfigurations",
      associatedLicenseAssetRulesetArNs: "AssociatedLicenseAssetRulesetARNs",
      properties: "Properties",
      licenseAssetGroupArn: "LicenseAssetGroupArn",
      status: "Status",
      statusMessage: "StatusMessage",
      latestUsageAnalysisTime: "LatestUsageAnalysisTime",
      latestResourceDiscoveryTime: "LatestResourceDiscoveryTime",
    },
  },
  { additionalProperties: s.json() },
);
