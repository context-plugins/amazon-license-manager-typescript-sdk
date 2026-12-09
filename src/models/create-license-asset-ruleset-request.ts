import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseAssetRuleSchema, type LicenseAssetRule } from "./license-asset-rule.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateLicenseAssetRulesetRequest = {
  /** License asset ruleset name. */
  name: string;
  /** License asset ruleset description. */
  description?: string;
  /** License asset rules. */
  rules: LicenseAssetRule[];
  /** Tags to add to the license asset ruleset. */
  tags?: Tag[];
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLicenseAssetRulesetRequestSchema: Schema<CreateLicenseAssetRulesetRequest> =
  s.object<CreateLicenseAssetRulesetRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      rules: s.array(s.lazy(() => licenseAssetRuleSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      clientToken: s.string(),
      _keysMap: {
        name: "Name",
        description: "Description",
        rules: "Rules",
        tags: "Tags",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
