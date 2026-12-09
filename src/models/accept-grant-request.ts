import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceptGrantRequest = {
  /** Amazon Resource Name (ARN) of the grant. */
  grantArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptGrantRequestSchema: Schema<AcceptGrantRequest> = s.object<AcceptGrantRequest>(
  {
    grantArn: s.string(),
    _keysMap: {
      grantArn: "GrantArn",
    },
  },
  { additionalProperties: s.json() },
);
