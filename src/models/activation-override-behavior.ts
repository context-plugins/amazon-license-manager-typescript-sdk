import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An activation option for your grant that determines the behavior of activating a grant.
 * Activation options can only be used with granted licenses sourced from the Amazon Web Services
 * Marketplace. Additionally, the operation must activate the grant. For the CreateGrantVersion
 * operation, specify ACTIVE for the Status parameter. For the CreateGrant operation, specify ACTIVE
 * for the DesiredStatus option. As a license administrator, you can optionally specify an
 * ActivationOverrideBehavior when activating a grant. As a grantor, you can optionally specify an
 * ActivationOverrideBehavior when you activa
 */
export const ActivationOverrideBehavior = {
  DistributedGrantsOnly: "DISTRIBUTED_GRANTS_ONLY",
  AllGrantsPermittedByIssuer: "ALL_GRANTS_PERMITTED_BY_ISSUER",
} as const;
export type ActivationOverrideBehavior =
  | (typeof ActivationOverrideBehavior)[keyof typeof ActivationOverrideBehavior]
  | (string & {});

export const activationOverrideBehaviorSchema: EnumSchema<ActivationOverrideBehavior> =
  s.enumOf<ActivationOverrideBehavior>(ActivationOverrideBehavior);
