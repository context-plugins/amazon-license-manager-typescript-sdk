import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainNetworkSettings = {
  /** Contains a list of subnets that apply for the Active Directory domain. */
  subnets: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainNetworkSettingsSchema: Schema<DomainNetworkSettings> = s.object<DomainNetworkSettings>(
  {
    subnets: s.array(s.string()),
    _keysMap: {
      subnets: "Subnets",
    },
  },
  { additionalProperties: s.json() },
);
