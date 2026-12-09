import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityProviderSchema, type IdentityProvider } from "./identity-provider.js";

export type UserDisassociateUserRequest = {
  /** The user name from the Active Directory identity provider for the user. */
  username?: string;
  /** The ID of the EC2 instance which provides user-based subscriptions. */
  instanceId?: string;
  /** Exactly one member is set. */
  identityProvider?: IdentityProvider;
  /** The Amazon Resource Name (ARN) of the user to disassociate from the EC2 instance. */
  instanceUserArn?: string;
  /**
   * The domain name of the Active Directory that contains information for the user to disassociate.
   */
  domain?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userDisassociateUserRequestSchema: Schema<UserDisassociateUserRequest> =
  s.object<UserDisassociateUserRequest>(
    {
      username: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      identityProvider: s.optional(s.lazy(() => identityProviderSchema)),
      instanceUserArn: s.optional(s.string()),
      domain: s.optional(s.string()),
      _keysMap: {
        username: "Username",
        instanceId: "InstanceId",
        identityProvider: "IdentityProvider",
        instanceUserArn: "InstanceUserArn",
        domain: "Domain",
      },
    },
    { additionalProperties: s.json() },
  );
