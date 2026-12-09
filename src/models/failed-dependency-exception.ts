import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailedDependencyException = {
  message?: string;
  errorCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedDependencyExceptionSchema: Schema<FailedDependencyException> =
  s.object<FailedDependencyException>(
    {
      message: s.optional(s.string()),
      errorCode: s.optional(s.string()),
      _keysMap: {
        message: "Message",
        errorCode: "ErrorCode",
      },
    },
    { additionalProperties: s.json() },
  );
