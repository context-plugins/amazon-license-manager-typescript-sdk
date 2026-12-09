import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the grant through which the license was received. Valid values: BuyerGrant - Grants
 * you the entitlement to use the license. DelegateGrant - Gives you read-only visibility into the
 * licenses and grants distributed to buyers, with no entitlement to use them.
 */
export const GrantTypeReceivedMetadata = {
  BuyerGrant: "BuyerGrant",
  DelegateGrant: "DelegateGrant",
} as const;
export type GrantTypeReceivedMetadata =
  | (typeof GrantTypeReceivedMetadata)[keyof typeof GrantTypeReceivedMetadata]
  | (string & {});

export const grantTypeReceivedMetadataSchema: EnumSchema<GrantTypeReceivedMetadata> =
  s.enumOf<GrantTypeReceivedMetadata>(GrantTypeReceivedMetadata);
