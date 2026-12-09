import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServerEndpoint = {
  /** The network address of the endpoint. */
  endpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverEndpointSchema: Schema<ServerEndpoint> = s.object<ServerEndpoint>(
  {
    endpoint: s.optional(s.string()),
    _keysMap: {
      endpoint: "Endpoint",
    },
  },
  { additionalProperties: s.json() },
);
