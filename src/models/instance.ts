import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Instance = {
  /** The AMI ID used to launch the instance. */
  amiId?: string;
  /** The instance ID of the resource. */
  instanceId?: string;
  /** The instance type of the resource. */
  instanceType?: string;
  /** The account ID which owns the instance. */
  accountId?: string;
  /** The status of the instance. */
  status?: string;
  /** The Region the instance is running in. */
  region?: string;
  /**
   * The usage operation of the instance. For more information, see For more information, see Usage
   * operation values in the License Manager User Guide.
   */
  usageOperation?: string;
  /**
   * The product code for the instance. For more information, see Usage operation values in the
   * License Manager User Guide .
   */
  productCode?: string[];
  /** The time in which the last discovery updated the instance details. */
  lastUpdatedTime?: string;
  /** The name of the license subscription that the instance uses. */
  subscriptionName?: string;
  /** The operating system software version that runs on your instance. */
  osVersion?: string;
  /**
   * The timestamp when you registered the third-party Linux subscription provider for the
   * subscription that the instance uses.
   */
  subscriptionProviderCreateTime?: string;
  /**
   * The timestamp from the last time that the instance synced with the registered third-party Linux
   * subscription provider.
   */
  subscriptionProviderUpdateTime?: string;
  /**
   * Indicates that you have two different license subscriptions for the same software on your
   * instance.
   */
  dualSubscription?: string;
  /**
   * Indicates that your instance uses a BYOL license subscription from a third-party Linux
   * subscription provider that you've registered with License Manager.
   */
  registeredWithSubscriptionProvider?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSchema: Schema<Instance> = s.object<Instance>(
  {
    amiId: s.optional(s.string()),
    instanceId: s.optional(s.string()),
    instanceType: s.optional(s.string()),
    accountId: s.optional(s.string()),
    status: s.optional(s.string()),
    region: s.optional(s.string()),
    usageOperation: s.optional(s.string()),
    productCode: s.optional(s.array(s.string())),
    lastUpdatedTime: s.optional(s.string()),
    subscriptionName: s.optional(s.string()),
    osVersion: s.optional(s.string()),
    subscriptionProviderCreateTime: s.optional(s.string()),
    subscriptionProviderUpdateTime: s.optional(s.string()),
    dualSubscription: s.optional(s.string()),
    registeredWithSubscriptionProvider: s.optional(s.string()),
    _keysMap: {
      amiId: "AmiId",
      instanceId: "InstanceID",
      instanceType: "InstanceType",
      accountId: "AccountID",
      status: "Status",
      region: "Region",
      usageOperation: "UsageOperation",
      productCode: "ProductCode",
      lastUpdatedTime: "LastUpdatedTime",
      subscriptionName: "SubscriptionName",
      osVersion: "OsVersion",
      subscriptionProviderCreateTime: "SubscriptionProviderCreateTime",
      subscriptionProviderUpdateTime: "SubscriptionProviderUpdateTime",
      dualSubscription: "DualSubscription",
      registeredWithSubscriptionProvider: "RegisteredWithSubscriptionProvider",
    },
  },
  { additionalProperties: s.json() },
);
