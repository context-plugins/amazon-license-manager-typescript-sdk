import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  licenseAwsLicenseManagerOperationsApiSchema,
  type LicenseAwsLicenseManagerOperationsApi,
} from "./license-aws-license-manager-operations-api.js";

export type ListLicenseVersionsResponse = {
  /** License details. */
  licenses?: LicenseAwsLicenseManagerOperationsApi[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLicenseVersionsResponseSchema: Schema<ListLicenseVersionsResponse> =
  s.object<ListLicenseVersionsResponse>(
    {
      licenses: s.optional(s.array(s.lazy(() => licenseAwsLicenseManagerOperationsApiSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        licenses: "Licenses",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
