import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";

export type ConsumedLicenseSummary = {
  /** Resource type of the resource consuming a license. */
  resourceType?: ResourceType;
  /** Number of licenses consumed by the resource. */
  consumedLicenses?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const consumedLicenseSummarySchema: Schema<ConsumedLicenseSummary> = s.object<ConsumedLicenseSummary>(
  {
    resourceType: s.optional(s.lazy(() => resourceTypeSchema)),
    consumedLicenses: s.optional(s.int()),
    _keysMap: {
      resourceType: "ResourceType",
      consumedLicenses: "ConsumedLicenses",
    },
  },
  { additionalProperties: s.json() },
);
