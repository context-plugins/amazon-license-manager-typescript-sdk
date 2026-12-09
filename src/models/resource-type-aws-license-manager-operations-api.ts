import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of server resource. */
export const ResourceTypeAwsLicenseManagerOperationsApi = {
  Ec2Instance: "EC2_INSTANCE",
  Ec2Host: "EC2_HOST",
  Ec2Ami: "EC2_AMI",
  Rds: "RDS",
  SystemsManagerManagedInstance: "SYSTEMS_MANAGER_MANAGED_INSTANCE",
} as const;
export type ResourceTypeAwsLicenseManagerOperationsApi =
  | (typeof ResourceTypeAwsLicenseManagerOperationsApi)[keyof typeof ResourceTypeAwsLicenseManagerOperationsApi]
  | (string & {});

export const resourceTypeAwsLicenseManagerOperationsApiSchema: EnumSchema<ResourceTypeAwsLicenseManagerOperationsApi> =
  s.enumOf<ResourceTypeAwsLicenseManagerOperationsApi>(ResourceTypeAwsLicenseManagerOperationsApi);
