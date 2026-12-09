import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type CreateGrantResponse = {
  /** Grant ARN. */
  grantArn?: string;
  /** Grant status. */
  status?: Status;
  /** Grant version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGrantResponseSchema: Schema<CreateGrantResponse> = s.object<CreateGrantResponse>(
  {
    grantArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
    version: s.optional(s.string()),
    _keysMap: {
      grantArn: "GrantArn",
      status: "Status",
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
