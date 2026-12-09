import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityProviderSchema, type IdentityProvider } from "./identity-provider.js";

export type UserAssociateUserRequest = {
  /** The user name from the identity provider. */
  username: string;
  /** The ID of the EC2 instance that provides the user-based subscription. */
  instanceId: string;
  /** Exactly one member is set. */
  identityProvider: IdentityProvider;
  /**
   * The domain name of the Active Directory that contains information for the user to associate.
   */
  domain?: string;
  /** The tags that apply for the user association. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userAssociateUserRequestSchema: Schema<UserAssociateUserRequest> =
  s.object<UserAssociateUserRequest>(
    {
      username: s.string(),
      instanceId: s.string(),
      identityProvider: identityProviderSchema,
      domain: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        username: "Username",
        instanceId: "InstanceId",
        identityProvider: "IdentityProvider",
        domain: "Domain",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
