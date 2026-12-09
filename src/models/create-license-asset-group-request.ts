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
import { tagSchema, type Tag } from "./tag.js";

export type CreateLicenseAssetGroupRequest = {
  /** License asset group name. */
  name: string;
  /** License asset group description. */
  description?: string;
  /** License asset group configurations. */
  licenseAssetGroupConfigurations: LicenseAssetGroupConfiguration[];
  /** ARNs of associated license asset rulesets. */
  associatedLicenseAssetRulesetArNs: string[];
  /** License asset group properties. */
  properties?: LicenseAssetGroupProperty[];
  /** Tags to add to the license asset group. */
  tags?: Tag[];
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLicenseAssetGroupRequestSchema: Schema<CreateLicenseAssetGroupRequest> =
  s.object<CreateLicenseAssetGroupRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      licenseAssetGroupConfigurations: s.array(s.lazy(() => licenseAssetGroupConfigurationSchema)),
      associatedLicenseAssetRulesetArNs: s.array(s.string()),
      properties: s.optional(s.array(s.lazy(() => licenseAssetGroupPropertySchema))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      clientToken: s.string(),
      _keysMap: {
        name: "Name",
        description: "Description",
        licenseAssetGroupConfigurations: "LicenseAssetGroupConfigurations",
        associatedLicenseAssetRulesetArNs: "AssociatedLicenseAssetRulesetARNs",
        properties: "Properties",
        tags: "Tags",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
