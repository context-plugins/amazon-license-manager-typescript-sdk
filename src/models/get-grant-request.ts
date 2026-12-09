import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetGrantRequest = {
  /** Amazon Resource Name (ARN) of the grant. */
  grantArn: string;
  /** Grant version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGrantRequestSchema: Schema<GetGrantRequest> = s.object<GetGrantRequest>(
  {
    grantArn: s.string(),
    version: s.optional(s.string()),
    _keysMap: {
      grantArn: "GrantArn",
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
