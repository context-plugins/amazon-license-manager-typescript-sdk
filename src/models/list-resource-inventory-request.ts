import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inventoryFilterSchema, type InventoryFilter } from "./inventory-filter.js";

export type ListResourceInventoryRequest = {
  /** Maximum number of results to return in a single call. */
  maxResults?: number;
  /** Token for the next set of results. */
  nextToken?: string;
  /**
   * Filters to scope the results. The following filters and logical operators are supported:
   * account_id - The ID of the Amazon Web Services account that owns the resource. Logical
   * operators are EQUALS | NOT_EQUALS. application_name - The name of the application. Logical
   * operators are EQUALS | BEGINS_WITH. license_included - The type of license included. Logical
   * operators are EQUALS | NOT_EQUALS. Possible values are sql-server-enterprise |
   * sql-server-standard | sql-server-web | windows-server-datacenter. platform - The platform of
   * the resource. Logical operators are EQUALS | BEGINS_WITH. resource_i
   */
  filters?: InventoryFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listResourceInventoryRequestSchema: Schema<ListResourceInventoryRequest> =
  s.object<ListResourceInventoryRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => inventoryFilterSchema))),
      _keysMap: {
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
