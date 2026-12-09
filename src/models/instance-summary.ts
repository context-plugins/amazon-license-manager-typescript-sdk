import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityProviderSchema, type IdentityProvider } from "./identity-provider.js";

export type InstanceSummary = {
  /** The ID of the EC2 instance, which provides user-based subscriptions. */
  instanceId: string;
  /** The status of an EC2 instance resource. */
  status: string;
  /** A list of provided user-based subscription products. */
  products: string[];
  /** The date of the last status check. */
  lastStatusCheckDate?: string;
  /** The status message for an EC2 instance. */
  statusMessage?: string;
  /** The AWS Account ID of the owner of this resource. */
  ownerAccountId?: string;
  /** Exactly one member is set. */
  identityProvider?: IdentityProvider;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSummarySchema: Schema<InstanceSummary> = s.object<InstanceSummary>(
  {
    instanceId: s.string(),
    status: s.string(),
    products: s.array(s.string()),
    lastStatusCheckDate: s.optional(s.string()),
    statusMessage: s.optional(s.string()),
    ownerAccountId: s.optional(s.string()),
    identityProvider: s.optional(s.lazy(() => identityProviderSchema)),
    _keysMap: {
      instanceId: "InstanceId",
      status: "Status",
      products: "Products",
      lastStatusCheckDate: "LastStatusCheckDate",
      statusMessage: "StatusMessage",
      ownerAccountId: "OwnerAccountId",
      identityProvider: "IdentityProvider",
    },
  },
  { additionalProperties: s.json() },
);
