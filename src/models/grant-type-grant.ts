import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the grant. Valid values: BuyerGrant - Grants the entitlement to use the license.
 * DelegateGrant - Gives the grantee read-only visibility into the licenses and grants distributed
 * to buyers, with no entitlement to use them.
 */
export const GrantTypeGrant = {
  BuyerGrant: "BuyerGrant",
  DelegateGrant: "DelegateGrant",
} as const;
export type GrantTypeGrant = (typeof GrantTypeGrant)[keyof typeof GrantTypeGrant] | (string & {});

export const grantTypeGrantSchema: EnumSchema<GrantTypeGrant> = s.enumOf<GrantTypeGrant>(GrantTypeGrant);
