import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RejectGrantRequest = {
  /** Amazon Resource Name (ARN) of the grant. */
  grantArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rejectGrantRequestSchema: Schema<RejectGrantRequest> = s.object<RejectGrantRequest>(
  {
    grantArn: s.string(),
    _keysMap: {
      grantArn: "GrantArn",
    },
  },
  { additionalProperties: s.json() },
);
