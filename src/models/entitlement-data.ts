import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  unitAwsLicenseManagerOperationsApiSchema,
  type UnitAwsLicenseManagerOperationsApi,
} from "./unit-aws-license-manager-operations-api.js";

export type EntitlementData = {
  /** Entitlement data name. */
  name: string;
  /** Entitlement data value. */
  value?: string;
  /** Entitlement data unit. */
  unit: UnitAwsLicenseManagerOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entitlementDataSchema: Schema<EntitlementData> = s.object<EntitlementData>(
  {
    name: s.string(),
    value: s.optional(s.string()),
    unit: unitAwsLicenseManagerOperationsApiSchema,
    _keysMap: {
      name: "Name",
      value: "Value",
      unit: "Unit",
    },
  },
  { additionalProperties: s.json() },
);
