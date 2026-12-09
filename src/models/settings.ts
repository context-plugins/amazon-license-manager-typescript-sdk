import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Settings = {
  /** The subnets defined for the registered identity provider. */
  subnets: string[];
  /**
   * A security group ID that allows inbound TCP port 1688 communication between resources in your
   * VPC and the VPC endpoint for activation servers.
   */
  securityGroupId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const settingsSchema: Schema<Settings> = s.object<Settings>(
  {
    subnets: s.array(s.string()),
    securityGroupId: s.string(),
    _keysMap: {
      subnets: "Subnets",
      securityGroupId: "SecurityGroupId",
    },
  },
  { additionalProperties: s.json() },
);
