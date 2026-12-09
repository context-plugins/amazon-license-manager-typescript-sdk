import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceSummarySchema, type InstanceSummary } from "./instance-summary.js";

export type ListInstancesResponse = {
  /**
   * An array of InstanceSummary resources that contain details about the instances that provide
   * user-based subscriptions and also meet the request criteria.
   */
  instanceSummaries?: InstanceSummary[];
  /**
   * The next token used for paginated responses. When this field isn't empty, there are additional
   * elements that the service hasn't included in this request. Use this token with the next request
   * to retrieve additional objects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstancesResponseSchema: Schema<ListInstancesResponse> = s.object<ListInstancesResponse>(
  {
    instanceSummaries: s.optional(s.array(s.lazy(() => instanceSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      instanceSummaries: "InstanceSummaries",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
