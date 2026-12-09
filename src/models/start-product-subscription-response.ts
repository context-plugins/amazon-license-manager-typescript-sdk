import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { productUserSummarySchema, type ProductUserSummary } from "./product-user-summary.js";

export type StartProductSubscriptionResponse = {
  productUserSummary: ProductUserSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startProductSubscriptionResponseSchema: Schema<StartProductSubscriptionResponse> =
  s.object<StartProductSubscriptionResponse>(
    {
      productUserSummary: productUserSummarySchema,
      _keysMap: {
        productUserSummary: "ProductUserSummary",
      },
    },
    { additionalProperties: s.json() },
  );
