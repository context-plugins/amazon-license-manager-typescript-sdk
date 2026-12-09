import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedDiscoveryInformation = {
  /** Time that automated discovery last ran. */
  lastRunTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedDiscoveryInformationSchema: Schema<AutomatedDiscoveryInformation> =
  s.object<AutomatedDiscoveryInformation>(
    {
      lastRunTime: s.optional(s.dateTime()),
      _keysMap: {
        lastRunTime: "LastRunTime",
      },
    },
    { additionalProperties: s.json() },
  );
