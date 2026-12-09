import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Resource type. */
export const ResourceTypeLicenseOperationFailure = {
  Ec2Instance: "EC2_INSTANCE",
  Ec2Host: "EC2_HOST",
  Ec2Ami: "EC2_AMI",
  Rds: "RDS",
  SystemsManagerManagedInstance: "SYSTEMS_MANAGER_MANAGED_INSTANCE",
} as const;
export type ResourceTypeLicenseOperationFailure =
  | (typeof ResourceTypeLicenseOperationFailure)[keyof typeof ResourceTypeLicenseOperationFailure]
  | (string & {});

export const resourceTypeLicenseOperationFailureSchema: EnumSchema<ResourceTypeLicenseOperationFailure> =
  s.enumOf<ResourceTypeLicenseOperationFailure>(ResourceTypeLicenseOperationFailure);
