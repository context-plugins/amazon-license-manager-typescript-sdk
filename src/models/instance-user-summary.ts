import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityProviderSchema, type IdentityProvider } from "./identity-provider.js";

export type InstanceUserSummary = {
  /** The user name from the identity provider for the user. */
  username: string;
  /** The ID of the EC2 instance that provides user-based subscriptions. */
  instanceId: string;
  /** Exactly one member is set. */
  identityProvider: IdentityProvider;
  /** The status of a user associated with an EC2 instance. */
  status: string;
  /** The Amazon Resource Name (ARN) that identifies the instance user. */
  instanceUserArn?: string;
  /** The status message for users of an EC2 instance. */
  statusMessage?: string;
  /**
   * The domain name of the Active Directory that contains the user information for the product
   * subscription.
   */
  domain?: string;
  /** The date a user was associated with an EC2 instance. */
  associationDate?: string;
  /** The date a user was disassociated from an EC2 instance. */
  disassociationDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceUserSummarySchema: Schema<InstanceUserSummary> = s.object<InstanceUserSummary>(
  {
    username: s.string(),
    instanceId: s.string(),
    identityProvider: identityProviderSchema,
    status: s.string(),
    instanceUserArn: s.optional(s.string()),
    statusMessage: s.optional(s.string()),
    domain: s.optional(s.string()),
    associationDate: s.optional(s.string()),
    disassociationDate: s.optional(s.string()),
    _keysMap: {
      username: "Username",
      instanceId: "InstanceId",
      identityProvider: "IdentityProvider",
      status: "Status",
      instanceUserArn: "InstanceUserArn",
      statusMessage: "StatusMessage",
      domain: "Domain",
      associationDate: "AssociationDate",
      disassociationDate: "DisassociationDate",
    },
  },
  { additionalProperties: s.json() },
);
