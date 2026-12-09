import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { productUserSummarySchema, type ProductUserSummary } from "./product-user-summary.js";

export type ListProductSubscriptionsResponse = {
  /** Metadata that describes the list product subscriptions operation. */
  productUserSummaries?: ProductUserSummary[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProductSubscriptionsResponseSchema: Schema<ListProductSubscriptionsResponse> =
  s.object<ListProductSubscriptionsResponse>(
    {
      productUserSummaries: s.optional(s.array(s.lazy(() => productUserSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        productUserSummaries: "ProductUserSummaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
