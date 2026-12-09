import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrganizationConfiguration = {
  /** Enables Organizations integration. */
  enableIntegration: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationConfigurationSchema: Schema<OrganizationConfiguration> =
  s.object<OrganizationConfiguration>(
    {
      enableIntegration: s.boolean(),
      _keysMap: {
        enableIntegration: "EnableIntegration",
      },
    },
    { additionalProperties: s.json() },
  );
