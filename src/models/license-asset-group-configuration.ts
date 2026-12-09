import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LicenseAssetGroupConfiguration = {
  /** License Asset Group Configuration Usage dimension. */
  usageDimension?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseAssetGroupConfigurationSchema: Schema<LicenseAssetGroupConfiguration> =
  s.object<LicenseAssetGroupConfiguration>(
    {
      usageDimension: s.optional(s.string()),
      _keysMap: {
        usageDimension: "UsageDimension",
      },
    },
    { additionalProperties: s.json() },
  );
