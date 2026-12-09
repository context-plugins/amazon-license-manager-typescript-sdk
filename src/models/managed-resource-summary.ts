import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeManagedResourceSummarySchema,
  type ResourceTypeManagedResourceSummary,
} from "./resource-type-managed-resource-summary.js";

export type ManagedResourceSummary = {
  /** Type of resource associated with a license. */
  resourceType?: ResourceTypeManagedResourceSummary;
  /** Number of resources associated with licenses. */
  associationCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedResourceSummarySchema: Schema<ManagedResourceSummary> = s.object<ManagedResourceSummary>(
  {
    resourceType: s.optional(s.lazy(() => resourceTypeManagedResourceSummarySchema)),
    associationCount: s.optional(s.int()),
    _keysMap: {
      resourceType: "ResourceType",
      associationCount: "AssociationCount",
    },
  },
  { additionalProperties: s.json() },
);
