import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubscriptionDeregisterSubscriptionProviderRequest = {
  /** The Amazon Resource Name (ARN) of the subscription provider resource to deregister. */
  subscriptionProviderArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionDeregisterSubscriptionProviderRequestSchema: Schema<SubscriptionDeregisterSubscriptionProviderRequest> =
  s.object<SubscriptionDeregisterSubscriptionProviderRequest>(
    {
      subscriptionProviderArn: s.string(),
      _keysMap: {
        subscriptionProviderArn: "SubscriptionProviderArn",
      },
    },
    { additionalProperties: s.json() },
  );
