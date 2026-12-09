import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisteredSubscriptionProvider = {
  /**
   * The Amazon Resource Name (ARN) of the Linux subscription provider resource that you registered.
   */
  subscriptionProviderArn?: string;
  /**
   * A supported third-party Linux subscription provider. License Manager currently supports Red Hat
   * subscriptions.
   */
  subscriptionProviderSource?: string;
  /**
   * The Amazon Resource Name (ARN) of the Secrets Manager secret that stores your registered Linux
   * subscription provider access token. For RHEL account subscriptions, this is the offline token.
   */
  secretArn?: string;
  /**
   * Indicates the status of your registered Linux subscription provider access token from the last
   * time License Manager retrieved subscription data. For RHEL account subscriptions, this is the
   * status of the offline token.
   */
  subscriptionProviderStatus?: string;
  /** A detailed message that's associated with your BYOL subscription provider token status. */
  subscriptionProviderStatusMessage?: string;
  /**
   * The timestamp from the last time that License Manager accessed third-party subscription data
   * for your account from your registered Linux subscription provider.
   */
  lastSuccessfulDataRetrievalTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registeredSubscriptionProviderSchema: Schema<RegisteredSubscriptionProvider> =
  s.object<RegisteredSubscriptionProvider>(
    {
      subscriptionProviderArn: s.optional(s.string()),
      subscriptionProviderSource: s.optional(s.string()),
      secretArn: s.optional(s.string()),
      subscriptionProviderStatus: s.optional(s.string()),
      subscriptionProviderStatusMessage: s.optional(s.string()),
      lastSuccessfulDataRetrievalTime: s.optional(s.string()),
      _keysMap: {
        subscriptionProviderArn: "SubscriptionProviderArn",
        subscriptionProviderSource: "SubscriptionProviderSource",
        secretArn: "SecretArn",
        subscriptionProviderStatus: "SubscriptionProviderStatus",
        subscriptionProviderStatusMessage: "SubscriptionProviderStatusMessage",
        lastSuccessfulDataRetrievalTime: "LastSuccessfulDataRetrievalTime",
      },
    },
    { additionalProperties: s.json() },
  );
