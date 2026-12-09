import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rdsSalSettingsSchema, type RdsSalSettings } from "./rds-sal-settings.js";

/** Exactly one member is set. */
export type ServerSettings = {
  rdsSalSettings?: RdsSalSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverSettingsSchema: Schema<ServerSettings> = s.object<ServerSettings>(
  {
    rdsSalSettings: s.optional(s.lazy(() => rdsSalSettingsSchema)),
    _keysMap: {
      rdsSalSettings: "RdsSalSettings",
    },
  },
  { additionalProperties: s.json() },
);
