import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Subscription = {
  /** The name of the subscription. */
  name?: string;
  /**
   * The type of subscription. The type can be subscription-included with Amazon EC2, Bring Your Own
   * Subscription model (BYOS), or from the Amazon Web Services Marketplace. Certain subscriptions
   * may use licensing from the Amazon Web Services Marketplace as well as OS licensing from Amazon
   * EC2 or BYOS.
   */
  type?: string;
  /** The total amount of running instances using this subscription. */
  instanceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionSchema: Schema<Subscription> = s.object<Subscription>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    instanceCount: s.optional(s.int()),
    _keysMap: {
      name: "Name",
      type: "Type",
      instanceCount: "InstanceCount",
    },
  },
  { additionalProperties: s.json() },
);
