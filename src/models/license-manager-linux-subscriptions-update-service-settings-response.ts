import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linuxSubscriptionsDiscoverySettingsSchema,
  type LinuxSubscriptionsDiscoverySettings,
} from "./linux-subscriptions-discovery-settings.js";

export type LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse = {
  /** Lists if discovery has been enabled for Linux subscriptions. */
  linuxSubscriptionsDiscovery?: string;
  linuxSubscriptionsDiscoverySettings?: LinuxSubscriptionsDiscoverySettings;
  /** Indicates the status of Linux subscriptions settings being applied. */
  status?: string;
  /** A message which details the Linux subscriptions service settings current status. */
  statusMessage?: Record<string, string>;
  /** The Region in which License Manager displays the aggregated data for Linux subscriptions. */
  homeRegions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseManagerLinuxSubscriptionsUpdateServiceSettingsResponseSchema: Schema<LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse> =
  s.object<LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse>(
    {
      linuxSubscriptionsDiscovery: s.optional(s.string()),
      linuxSubscriptionsDiscoverySettings: s.optional(
        s.lazy(() => linuxSubscriptionsDiscoverySettingsSchema),
      ),
      status: s.optional(s.string()),
      statusMessage: s.optional(s.record(s.string(), s.string())),
      homeRegions: s.optional(s.array(s.string())),
      _keysMap: {
        linuxSubscriptionsDiscovery: "LinuxSubscriptionsDiscovery",
        linuxSubscriptionsDiscoverySettings: "LinuxSubscriptionsDiscoverySettings",
        status: "Status",
        statusMessage: "StatusMessage",
        homeRegions: "HomeRegions",
      },
    },
    { additionalProperties: s.json() },
  );
