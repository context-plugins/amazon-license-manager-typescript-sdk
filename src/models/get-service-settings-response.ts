import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  organizationConfigurationSchema,
  type OrganizationConfiguration,
} from "./organization-configuration.js";
import { serviceStatusSchema, type ServiceStatus } from "./service-status.js";

export type GetServiceSettingsResponse = {
  /**
   * Regional S3 bucket path for storing reports, license trail event data, discovery data, and so
   * on.
   */
  s3BucketArn?: string;
  /** SNS topic configured to receive notifications from License Manager. */
  snsTopicArn?: string;
  organizationConfiguration?: OrganizationConfiguration;
  /** Indicates whether cross-account discovery is enabled. */
  enableCrossAccountsDiscovery?: boolean;
  /**
   * Amazon Resource Name (ARN) of the resource share. The License Manager management account
   * provides member accounts with access to this share.
   */
  licenseManagerResourceShareArn?: string;
  /** Cross region discovery home region. */
  crossRegionDiscoveryHomeRegion?: string;
  /** Cross region discovery source regions. */
  crossRegionDiscoverySourceRegions?: string[];
  serviceStatus?: ServiceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getServiceSettingsResponseSchema: Schema<GetServiceSettingsResponse> =
  s.object<GetServiceSettingsResponse>(
    {
      s3BucketArn: s.optional(s.string()),
      snsTopicArn: s.optional(s.string()),
      organizationConfiguration: s.optional(s.lazy(() => organizationConfigurationSchema)),
      enableCrossAccountsDiscovery: s.optional(s.boolean()),
      licenseManagerResourceShareArn: s.optional(s.string()),
      crossRegionDiscoveryHomeRegion: s.optional(s.string()),
      crossRegionDiscoverySourceRegions: s.optional(s.array(s.string())),
      serviceStatus: s.optional(s.lazy(() => serviceStatusSchema)),
      _keysMap: {
        s3BucketArn: "S3BucketArn",
        snsTopicArn: "SnsTopicArn",
        organizationConfiguration: "OrganizationConfiguration",
        enableCrossAccountsDiscovery: "EnableCrossAccountsDiscovery",
        licenseManagerResourceShareArn: "LicenseManagerResourceShareArn",
        crossRegionDiscoveryHomeRegion: "CrossRegionDiscoveryHomeRegion",
        crossRegionDiscoverySourceRegions: "CrossRegionDiscoverySourceRegions",
        serviceStatus: "ServiceStatus",
      },
    },
    { additionalProperties: s.json() },
  );
