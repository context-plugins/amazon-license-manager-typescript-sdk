import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linuxSubscriptionsDiscoverySettingsSchema,
  type LinuxSubscriptionsDiscoverySettings,
} from "./linux-subscriptions-discovery-settings.js";

export type SubscriptionUpdateServiceSettingsRequest = {
  /** Describes if the discovery of Linux subscriptions is enabled. */
  linuxSubscriptionsDiscovery: string;
  linuxSubscriptionsDiscoverySettings: LinuxSubscriptionsDiscoverySettings;
  /**
   * Describes if updates are allowed to the service settings for Linux subscriptions. If you allow
   * updates, you can aggregate Linux subscription data in more than one home Region.
   */
  allowUpdate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionUpdateServiceSettingsRequestSchema: Schema<SubscriptionUpdateServiceSettingsRequest> =
  s.object<SubscriptionUpdateServiceSettingsRequest>(
    {
      linuxSubscriptionsDiscovery: s.string(),
      linuxSubscriptionsDiscoverySettings: linuxSubscriptionsDiscoverySettingsSchema,
      allowUpdate: s.optional(s.boolean()),
      _keysMap: {
        linuxSubscriptionsDiscovery: "LinuxSubscriptionsDiscovery",
        linuxSubscriptionsDiscoverySettings: "LinuxSubscriptionsDiscoverySettings",
        allowUpdate: "AllowUpdate",
      },
    },
    { additionalProperties: s.json() },
  );
