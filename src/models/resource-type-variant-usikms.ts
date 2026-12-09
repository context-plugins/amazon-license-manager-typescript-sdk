import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of resource. */
export const ResourceTypeVariantUsikms = {
  Ec2Instance: "EC2_INSTANCE",
  Ec2Host: "EC2_HOST",
  Ec2Ami: "EC2_AMI",
  Rds: "RDS",
  SystemsManagerManagedInstance: "SYSTEMS_MANAGER_MANAGED_INSTANCE",
} as const;
export type ResourceTypeVariantUsikms =
  | (typeof ResourceTypeVariantUsikms)[keyof typeof ResourceTypeVariantUsikms]
  | (string & {});

export const resourceTypeVariantUsikmsSchema: EnumSchema<ResourceTypeVariantUsikms> =
  s.enumOf<ResourceTypeVariantUsikms>(ResourceTypeVariantUsikms);
