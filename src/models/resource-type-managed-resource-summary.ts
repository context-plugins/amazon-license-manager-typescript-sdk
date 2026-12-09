import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of resource associated with a license. */
export const ResourceTypeManagedResourceSummary = {
  Ec2Instance: "EC2_INSTANCE",
  Ec2Host: "EC2_HOST",
  Ec2Ami: "EC2_AMI",
  Rds: "RDS",
  SystemsManagerManagedInstance: "SYSTEMS_MANAGER_MANAGED_INSTANCE",
} as const;
export type ResourceTypeManagedResourceSummary =
  | (typeof ResourceTypeManagedResourceSummary)[keyof typeof ResourceTypeManagedResourceSummary]
  | (string & {});

export const resourceTypeManagedResourceSummarySchema: EnumSchema<ResourceTypeManagedResourceSummary> =
  s.enumOf<ResourceTypeManagedResourceSummary>(ResourceTypeManagedResourceSummary);
