import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowedOperationSchema, type AllowedOperation } from "./allowed-operation.js";
import { optionsSchema, type Options } from "./options.js";
import { statusSchema, type Status } from "./status.js";

export type CreateGrantVersionRequest = {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken: string;
  /** Amazon Resource Name (ARN) of the grant. */
  grantArn: string;
  /** Grant name. */
  grantName?: string;
  /** Allowed operations for the grant. */
  allowedOperations?: AllowedOperation[];
  /** Grant status. */
  status?: Status;
  /** Grant status reason. */
  statusReason?: string;
  /** Current version of the grant. */
  sourceVersion?: string;
  options?: Options;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGrantVersionRequestSchema: Schema<CreateGrantVersionRequest> =
  s.object<CreateGrantVersionRequest>(
    {
      clientToken: s.string(),
      grantArn: s.string(),
      grantName: s.optional(s.string()),
      allowedOperations: s.optional(s.array(s.lazy(() => allowedOperationSchema))),
      status: s.optional(s.lazy(() => statusSchema)),
      statusReason: s.optional(s.string()),
      sourceVersion: s.optional(s.string()),
      options: s.optional(s.lazy(() => optionsSchema)),
      _keysMap: {
        clientToken: "ClientToken",
        grantArn: "GrantArn",
        grantName: "GrantName",
        allowedOperations: "AllowedOperations",
        status: "Status",
        statusReason: "StatusReason",
        sourceVersion: "SourceVersion",
        options: "Options",
      },
    },
    { additionalProperties: s.json() },
  );
