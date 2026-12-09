import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProvisionalConfiguration = {
  /** Maximum time for the provisional configuration, in minutes. */
  maxTimeToLiveInMinutes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisionalConfigurationSchema: Schema<ProvisionalConfiguration> =
  s.object<ProvisionalConfiguration>(
    {
      maxTimeToLiveInMinutes: s.int(),
      _keysMap: {
        maxTimeToLiveInMinutes: "MaxTimeToLiveInMinutes",
      },
    },
    { additionalProperties: s.json() },
  );
