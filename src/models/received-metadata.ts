import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowedOperationSchema, type AllowedOperation } from "./allowed-operation.js";
import {
  grantTypeReceivedMetadataSchema,
  type GrantTypeReceivedMetadata,
} from "./grant-type-received-metadata.js";
import { receivedStatusSchema, type ReceivedStatus } from "./received-status.js";

export type ReceivedMetadata = {
  /** Received status. */
  receivedStatus?: ReceivedStatus;
  /** Received status reason. */
  receivedStatusReason?: string;
  /** Allowed operations. */
  allowedOperations?: AllowedOperation[];
  /**
   * The type of the grant through which the license was received. Valid values: BuyerGrant - Grants
   * you the entitlement to use the license. DelegateGrant - Gives you read-only visibility into the
   * licenses and grants distributed to buyers, with no entitlement to use them.
   */
  grantType?: GrantTypeReceivedMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const receivedMetadataSchema: Schema<ReceivedMetadata> = s.object<ReceivedMetadata>(
  {
    receivedStatus: s.optional(s.lazy(() => receivedStatusSchema)),
    receivedStatusReason: s.optional(s.string()),
    allowedOperations: s.optional(s.array(s.lazy(() => allowedOperationSchema))),
    grantType: s.optional(s.lazy(() => grantTypeReceivedMetadataSchema)),
    _keysMap: {
      receivedStatus: "ReceivedStatus",
      receivedStatusReason: "ReceivedStatusReason",
      allowedOperations: "AllowedOperations",
      grantType: "GrantType",
    },
  },
  { additionalProperties: s.json() },
);
