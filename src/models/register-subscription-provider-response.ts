import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterSubscriptionProviderResponse = {
  /** The Linux subscription provider that you registered. */
  subscriptionProviderSource?: string;
  /**
   * The Amazon Resource Name (ARN) of the Linux subscription provider resource that you registered.
   */
  subscriptionProviderArn?: string;
  /**
   * Indicates the status of the registration action for the Linux subscription provider that you
   * requested.
   */
  subscriptionProviderStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerSubscriptionProviderResponseSchema: Schema<RegisterSubscriptionProviderResponse> =
  s.object<RegisterSubscriptionProviderResponse>(
    {
      subscriptionProviderSource: s.optional(s.string()),
      subscriptionProviderArn: s.optional(s.string()),
      subscriptionProviderStatus: s.optional(s.string()),
      _keysMap: {
        subscriptionProviderSource: "SubscriptionProviderSource",
        subscriptionProviderArn: "SubscriptionProviderArn",
        subscriptionProviderStatus: "SubscriptionProviderStatus",
      },
    },
    { additionalProperties: s.json() },
  );
