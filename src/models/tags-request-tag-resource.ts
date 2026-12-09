import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagsRequestTagResource = {
  /** The tags to apply to the specified resource. */
  tags: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagsRequestTagResourceSchema: Schema<TagsRequestTagResource> = s.object<TagsRequestTagResource>(
  {
    tags: s.record(s.string(), s.string()),
    _keysMap: {
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
