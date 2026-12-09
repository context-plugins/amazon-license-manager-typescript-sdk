import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeAwsLicenseManagerOperationsApiSchema,
  type ResourceTypeAwsLicenseManagerOperationsApi,
} from "./resource-type-aws-license-manager-operations-api.js";

export type LicenseConfigurationAssociation = {
  /** Amazon Resource Name (ARN) of the resource. */
  resourceArn?: string;
  /** Type of server resource. */
  resourceType?: ResourceTypeAwsLicenseManagerOperationsApi;
  /** ID of the Amazon Web Services account that owns the resource consuming licenses. */
  resourceOwnerId?: string;
  /** Time when the license configuration was associated with the resource. */
  associationTime?: Date;
  /** Scope of AMI associations. The possible value is cross-account. */
  amiAssociationScope?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseConfigurationAssociationSchema: Schema<LicenseConfigurationAssociation> =
  s.object<LicenseConfigurationAssociation>(
    {
      resourceArn: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeAwsLicenseManagerOperationsApiSchema)),
      resourceOwnerId: s.optional(s.string()),
      associationTime: s.optional(s.dateTime()),
      amiAssociationScope: s.optional(s.string()),
      _keysMap: {
        resourceArn: "ResourceArn",
        resourceType: "ResourceType",
        resourceOwnerId: "ResourceOwnerId",
        associationTime: "AssociationTime",
        amiAssociationScope: "AmiAssociationScope",
      },
    },
    { additionalProperties: s.json() },
  );
