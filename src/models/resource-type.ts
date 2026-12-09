import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Resource type of the resource consuming a license. */
export const ResourceType = {
  Ec2Instance: "EC2_INSTANCE",
  Ec2Host: "EC2_HOST",
  Ec2Ami: "EC2_AMI",
  Rds: "RDS",
  SystemsManagerManagedInstance: "SYSTEMS_MANAGER_MANAGED_INSTANCE",
} as const;
export type ResourceType = (typeof ResourceType)[keyof typeof ResourceType] | (string & {});

export const resourceTypeSchema: EnumSchema<ResourceType> = s.enumOf<ResourceType>(ResourceType);
