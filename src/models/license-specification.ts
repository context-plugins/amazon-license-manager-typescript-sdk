import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LicenseSpecification = {
  /** Amazon Resource Name (ARN) of the license configuration. */
  licenseConfigurationArn: string;
  /** Scope of AMI associations. The possible value is cross-account. */
  amiAssociationScope?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseSpecificationSchema: Schema<LicenseSpecification> = s.object<LicenseSpecification>(
  {
    licenseConfigurationArn: s.string(),
    amiAssociationScope: s.optional(s.string()),
    _keysMap: {
      licenseConfigurationArn: "LicenseConfigurationArn",
      amiAssociationScope: "AmiAssociationScope",
    },
  },
  { additionalProperties: s.json() },
);
