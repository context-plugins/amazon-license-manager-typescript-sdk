import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CrossAccountDiscoveryServiceStatus = {
  /** Status message for cross-account discovery service. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crossAccountDiscoveryServiceStatusSchema: Schema<CrossAccountDiscoveryServiceStatus> =
  s.object<CrossAccountDiscoveryServiceStatus>(
    {
      message: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
