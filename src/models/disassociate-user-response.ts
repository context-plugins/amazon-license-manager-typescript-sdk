import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceUserSummarySchema, type InstanceUserSummary } from "./instance-user-summary.js";

export type DisassociateUserResponse = {
  instanceUserSummary: InstanceUserSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateUserResponseSchema: Schema<DisassociateUserResponse> =
  s.object<DisassociateUserResponse>(
    {
      instanceUserSummary: instanceUserSummarySchema,
      _keysMap: {
        instanceUserSummary: "InstanceUserSummary",
      },
    },
    { additionalProperties: s.json() },
  );
