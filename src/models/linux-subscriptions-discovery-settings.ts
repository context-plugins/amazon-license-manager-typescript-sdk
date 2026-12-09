import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinuxSubscriptionsDiscoverySettings = {
  /** The Regions in which to discover data for Linux subscriptions. */
  sourceRegions: string[];
  /** Details if you have enabled resource discovery across your accounts in Organizations. */
  organizationIntegration: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linuxSubscriptionsDiscoverySettingsSchema: Schema<LinuxSubscriptionsDiscoverySettings> =
  s.object<LinuxSubscriptionsDiscoverySettings>(
    {
      sourceRegions: s.array(s.string()),
      organizationIntegration: s.string(),
      _keysMap: {
        sourceRegions: "SourceRegions",
        organizationIntegration: "OrganizationIntegration",
      },
    },
    { additionalProperties: s.json() },
  );
