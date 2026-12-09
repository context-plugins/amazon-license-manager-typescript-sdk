import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LicenseAssetGroupProperty = {
  /** Property key. */
  key: string;
  /** Property value. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseAssetGroupPropertySchema: Schema<LicenseAssetGroupProperty> =
  s.object<LicenseAssetGroupProperty>(
    {
      key: s.string(),
      value: s.string(),
      _keysMap: {
        key: "Key",
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
