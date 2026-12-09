import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteGrantRequest = {
  /** Amazon Resource Name (ARN) of the grant. */
  grantArn: string;
  /** The Status reason for the delete request. */
  statusReason?: string;
  /** Current version of the grant. */
  version: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGrantRequestSchema: Schema<DeleteGrantRequest> = s.object<DeleteGrantRequest>(
  {
    grantArn: s.string(),
    statusReason: s.optional(s.string()),
    version: s.string(),
    _keysMap: {
      grantArn: "GrantArn",
      statusReason: "StatusReason",
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
