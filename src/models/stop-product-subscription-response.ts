import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { productUserSummarySchema, type ProductUserSummary } from "./product-user-summary.js";

export type StopProductSubscriptionResponse = {
  productUserSummary: ProductUserSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopProductSubscriptionResponseSchema: Schema<StopProductSubscriptionResponse> =
  s.object<StopProductSubscriptionResponse>(
    {
      productUserSummary: productUserSummarySchema,
      _keysMap: {
        productUserSummary: "ProductUserSummary",
      },
    },
    { additionalProperties: s.json() },
  );
