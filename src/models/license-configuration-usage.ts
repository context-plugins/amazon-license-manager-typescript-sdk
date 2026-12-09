import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeVariantUsikmsSchema,
  type ResourceTypeVariantUsikms,
} from "./resource-type-variant-usikms.js";

export type LicenseConfigurationUsage = {
  /** Amazon Resource Name (ARN) of the resource. */
  resourceArn?: string;
  /** Type of resource. */
  resourceType?: ResourceTypeVariantUsikms;
  /** Status of the resource. */
  resourceStatus?: string;
  /** ID of the account that owns the resource. */
  resourceOwnerId?: string;
  /** Time when the license configuration was initially associated with the resource. */
  associationTime?: Date;
  /** Number of licenses consumed by the resource. */
  consumedLicenses?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseConfigurationUsageSchema: Schema<LicenseConfigurationUsage> =
  s.object<LicenseConfigurationUsage>(
    {
      resourceArn: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeVariantUsikmsSchema)),
      resourceStatus: s.optional(s.string()),
      resourceOwnerId: s.optional(s.string()),
      associationTime: s.optional(s.dateTime()),
      consumedLicenses: s.optional(s.int()),
      _keysMap: {
        resourceArn: "ResourceArn",
        resourceType: "ResourceType",
        resourceStatus: "ResourceStatus",
        resourceOwnerId: "ResourceOwnerId",
        associationTime: "AssociationTime",
        consumedLicenses: "ConsumedLicenses",
      },
    },
    { additionalProperties: s.json() },
  );
