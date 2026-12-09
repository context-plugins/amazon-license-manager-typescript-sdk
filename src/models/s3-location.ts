import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Location = {
  /** Name of the S3 bucket reports are published to. */
  bucket?: string;
  /** Prefix of the S3 bucket reports are published to. */
  keyPrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3LocationSchema: Schema<S3Location> = s.object<S3Location>(
  {
    bucket: s.optional(s.string()),
    keyPrefix: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
