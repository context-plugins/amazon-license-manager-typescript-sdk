import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeVariantUsikmsSchema,
  type ResourceTypeVariantUsikms,
} from "./resource-type-variant-usikms.js";

export type ResourceInventory = {
  /** ID of the resource. */
  resourceId?: string;
  /** Type of resource. */
  resourceType?: ResourceTypeVariantUsikms;
  /** Amazon Resource Name (ARN) of the resource. */
  resourceArn?: string;
  /** Platform of the resource. */
  platform?: string;
  /** Platform version of the resource in the inventory. */
  platformVersion?: string;
  /** ID of the account that owns the resource. */
  resourceOwningAccountId?: string;
  /** List of Marketplace product codes associated with the resource. */
  marketplaceProductCodes?: string[];
  /** Usage operation value that corresponds to the license type for billing purposes. */
  usageOperation?: string;
  /** Amazon Machine Image (AMI) ID associated with the resource. */
  amiId?: string;
  /** Dedicated Host ID where the resource is running. */
  hostId?: string;
  /** Region where the resource is located. */
  region?: string;
  /** EC2 instance type of the resource. */
  instanceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceInventorySchema: Schema<ResourceInventory> = s.object<ResourceInventory>(
  {
    resourceId: s.optional(s.string()),
    resourceType: s.optional(s.lazy(() => resourceTypeVariantUsikmsSchema)),
    resourceArn: s.optional(s.string()),
    platform: s.optional(s.string()),
    platformVersion: s.optional(s.string()),
    resourceOwningAccountId: s.optional(s.string()),
    marketplaceProductCodes: s.optional(s.array(s.string())),
    usageOperation: s.optional(s.string()),
    amiId: s.optional(s.string()),
    hostId: s.optional(s.string()),
    region: s.optional(s.string()),
    instanceType: s.optional(s.string()),
    _keysMap: {
      resourceId: "ResourceId",
      resourceType: "ResourceType",
      resourceArn: "ResourceArn",
      platform: "Platform",
      platformVersion: "PlatformVersion",
      resourceOwningAccountId: "ResourceOwningAccountId",
      marketplaceProductCodes: "MarketplaceProductCodes",
      usageOperation: "UsageOperation",
      amiId: "AmiId",
      hostId: "HostId",
      region: "Region",
      instanceType: "InstanceType",
    },
  },
  { additionalProperties: s.json() },
);
