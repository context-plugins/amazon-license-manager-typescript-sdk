import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of grant to create. For more information about each type, see the preceding description
 * of this operation. Valid values: BuyerGrant - The default grant type if you don't specify a
 * value. Conveys the entitlement to use the license. DelegateGrant - Gives the grantee read-only
 * visibility into the licenses and grants that you have distributed to buyers, with no entitlement
 * to use them.
 */
export const GrantType = {
  BuyerGrant: "BuyerGrant",
  DelegateGrant: "DelegateGrant",
} as const;
export type GrantType = (typeof GrantType)[keyof typeof GrantType] | (string & {});

export const grantTypeSchema: EnumSchema<GrantType> = s.enumOf<GrantType>(GrantType);
