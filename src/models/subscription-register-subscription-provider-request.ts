import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubscriptionRegisterSubscriptionProviderRequest = {
  /** The supported Linux subscription provider to register. */
  subscriptionProviderSource: string;
  /**
   * The Amazon Resource Name (ARN) of the secret where you've stored your subscription provider's
   * access token. For RHEL subscriptions managed through the Red Hat Subscription Manager (RHSM),
   * the secret contains your Red Hat Offline token.
   */
  secretArn: string;
  /** The metadata tags to assign to your registered Linux subscription provider resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionRegisterSubscriptionProviderRequestSchema: Schema<SubscriptionRegisterSubscriptionProviderRequest> =
  s.object<SubscriptionRegisterSubscriptionProviderRequest>(
    {
      subscriptionProviderSource: s.string(),
      secretArn: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        subscriptionProviderSource: "SubscriptionProviderSource",
        secretArn: "SecretArn",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
