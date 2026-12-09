import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRegisteredSubscriptionProviderResponse = {
  /** The Amazon Resource Name (ARN) for the BYOL registration resource specified in the request. */
  subscriptionProviderArn?: string;
  /** The subscription provider for the BYOL registration resource specified in the request. */
  subscriptionProviderSource?: string;
  /**
   * The Amazon Resource Name (ARN) of the third-party access secret stored in Secrets Manager for
   * the BYOL registration resource specified in the request.
   */
  secretArn?: string;
  /**
   * The status of the Linux subscription provider access token from the last successful
   * subscription data request.
   */
  subscriptionProviderStatus?: string;
  /** The detailed message from your subscription provider token status. */
  subscriptionProviderStatusMessage?: string;
  /**
   * The timestamp from the last time License Manager retrieved subscription details from your
   * registered third-party Linux subscription provider.
   */
  lastSuccessfulDataRetrievalTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRegisteredSubscriptionProviderResponseSchema: Schema<GetRegisteredSubscriptionProviderResponse> =
  s.object<GetRegisteredSubscriptionProviderResponse>(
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
