import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityProviderSummarySchema, type IdentityProviderSummary } from "./identity-provider-summary.js";

export type UpdateIdentityProviderSettingsResponse = {
  identityProviderSummary: IdentityProviderSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateIdentityProviderSettingsResponseSchema: Schema<UpdateIdentityProviderSettingsResponse> =
  s.object<UpdateIdentityProviderSettingsResponse>(
    {
      identityProviderSummary: identityProviderSummarySchema,
      _keysMap: {
        identityProviderSummary: "IdentityProviderSummary",
      },
    },
    { additionalProperties: s.json() },
  );
