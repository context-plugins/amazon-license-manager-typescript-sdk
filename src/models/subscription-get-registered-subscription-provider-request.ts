import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubscriptionGetRegisteredSubscriptionProviderRequest = {
  /** The Amazon Resource Name (ARN) of the BYOL registration resource to get details for. */
  subscriptionProviderArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionGetRegisteredSubscriptionProviderRequestSchema: Schema<SubscriptionGetRegisteredSubscriptionProviderRequest> =
  s.object<SubscriptionGetRegisteredSubscriptionProviderRequest>(
    {
      subscriptionProviderArn: s.string(),
      _keysMap: {
        subscriptionProviderArn: "SubscriptionProviderArn",
      },
    },
    { additionalProperties: s.json() },
  );
