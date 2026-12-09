import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseSchema, type License } from "./license.js";

export type GetLicenseResponse = {
  license?: License;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLicenseResponseSchema: Schema<GetLicenseResponse> = s.object<GetLicenseResponse>(
  {
    license: s.optional(s.lazy(() => licenseSchema)),
    _keysMap: {
      license: "License",
    },
  },
  { additionalProperties: s.json() },
);
