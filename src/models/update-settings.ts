import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateSettings = {
  /**
   * The ID of one or more subnets in which License Manager will create a VPC endpoint for products
   * that require connectivity to activation servers.
   */
  addSubnets: string[];
  /** The ID of one or more subnets to remove. */
  removeSubnets: string[];
  /**
   * A security group ID that allows inbound TCP port 1688 communication between resources in your
   * VPC and the VPC endpoints for activation servers.
   */
  securityGroupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSettingsSchema: Schema<UpdateSettings> = s.object<UpdateSettings>(
  {
    addSubnets: s.array(s.string()),
    removeSubnets: s.array(s.string()),
    securityGroupId: s.optional(s.string()),
    _keysMap: {
      addSubnets: "AddSubnets",
      removeSubnets: "RemoveSubnets",
      securityGroupId: "SecurityGroupId",
    },
  },
  { additionalProperties: s.json() },
);
