import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serverSettingsSchema, type ServerSettings } from "./server-settings.js";

export type LicenseServerSettings = {
  /** The type of license server. */
  serverType: string;
  /** Exactly one member is set. */
  serverSettings: ServerSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseServerSettingsSchema: Schema<LicenseServerSettings> = s.object<LicenseServerSettings>(
  {
    serverType: s.string(),
    serverSettings: serverSettingsSchema,
    _keysMap: {
      serverType: "ServerType",
      serverSettings: "ServerSettings",
    },
  },
  { additionalProperties: s.json() },
);
