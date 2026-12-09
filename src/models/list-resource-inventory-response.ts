import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceInventorySchema, type ResourceInventory } from "./resource-inventory.js";

export type ListResourceInventoryResponse = {
  /** Information about the resources. */
  resourceInventoryList?: ResourceInventory[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listResourceInventoryResponseSchema: Schema<ListResourceInventoryResponse> =
  s.object<ListResourceInventoryResponse>(
    {
      resourceInventoryList: s.optional(s.array(s.lazy(() => resourceInventorySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        resourceInventoryList: "ResourceInventoryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
