import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceUserSummarySchema, type InstanceUserSummary } from "./instance-user-summary.js";

export type AssociateUserResponse = {
  instanceUserSummary: InstanceUserSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateUserResponseSchema: Schema<AssociateUserResponse> = s.object<AssociateUserResponse>(
  {
    instanceUserSummary: instanceUserSummarySchema,
    _keysMap: {
      instanceUserSummary: "InstanceUserSummary",
    },
  },
  { additionalProperties: s.json() },
);
