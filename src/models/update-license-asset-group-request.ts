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
  statusUpdateLicenseAssetGroupRequestSchema,
  type StatusUpdateLicenseAssetGroupRequest,
} from "./status-update-license-asset-group-request.js";

export type UpdateLicenseAssetGroupRequest = {
  /** License asset group name. */
  name?: string;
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
  /** License asset group status. The possible values are ACTIVE | DISABLED. */
  status?: StatusUpdateLicenseAssetGroupRequest;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLicenseAssetGroupRequestSchema: Schema<UpdateLicenseAssetGroupRequest> =
  s.object<UpdateLicenseAssetGroupRequest>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      licenseAssetGroupConfigurations: s.optional(
        s.array(s.lazy(() => licenseAssetGroupConfigurationSchema)),
      ),
      associatedLicenseAssetRulesetArNs: s.array(s.string()),
      properties: s.optional(s.array(s.lazy(() => licenseAssetGroupPropertySchema))),
      licenseAssetGroupArn: s.string(),
      status: s.optional(s.lazy(() => statusUpdateLicenseAssetGroupRequestSchema)),
      clientToken: s.string(),
      _keysMap: {
        name: "Name",
        description: "Description",
        licenseAssetGroupConfigurations: "LicenseAssetGroupConfigurations",
        associatedLicenseAssetRulesetArNs: "AssociatedLicenseAssetRulesetARNs",
        properties: "Properties",
        licenseAssetGroupArn: "LicenseAssetGroupArn",
        status: "Status",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
