import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  organizationConfigurationSchema,
  type OrganizationConfiguration,
} from "./organization-configuration.js";

export type UpdateServiceSettingsRequest = {
  /**
   * Amazon Resource Name (ARN) of the Amazon S3 bucket where the License Manager information is
   * stored.
   */
  s3BucketArn?: string;
  /** Amazon Resource Name (ARN) of the Amazon SNS topic used for License Manager alerts. */
  snsTopicArn?: string;
  organizationConfiguration?: OrganizationConfiguration;
  /** Activates cross-account discovery. */
  enableCrossAccountsDiscovery?: boolean;
  /** Cross region discovery enabled source regions. */
  enabledDiscoverySourceRegions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateServiceSettingsRequestSchema: Schema<UpdateServiceSettingsRequest> =
  s.object<UpdateServiceSettingsRequest>(
    {
      s3BucketArn: s.optional(s.string()),
      snsTopicArn: s.optional(s.string()),
      organizationConfiguration: s.optional(s.lazy(() => organizationConfigurationSchema)),
      enableCrossAccountsDiscovery: s.optional(s.boolean()),
      enabledDiscoverySourceRegions: s.optional(s.array(s.string())),
      _keysMap: {
        s3BucketArn: "S3BucketArn",
        snsTopicArn: "SnsTopicArn",
        organizationConfiguration: "OrganizationConfiguration",
        enableCrossAccountsDiscovery: "EnableCrossAccountsDiscovery",
        enabledDiscoverySourceRegions: "EnabledDiscoverySourceRegions",
      },
    },
    { additionalProperties: s.json() },
  );
