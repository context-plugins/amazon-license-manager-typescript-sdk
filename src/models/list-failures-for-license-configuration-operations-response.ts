import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseOperationFailureSchema, type LicenseOperationFailure } from "./license-operation-failure.js";

export type ListFailuresForLicenseConfigurationOperationsResponse = {
  /** License configuration operations that failed. */
  licenseOperationFailureList?: LicenseOperationFailure[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFailuresForLicenseConfigurationOperationsResponseSchema: Schema<ListFailuresForLicenseConfigurationOperationsResponse> =
  s.object<ListFailuresForLicenseConfigurationOperationsResponse>(
    {
      licenseOperationFailureList: s.optional(s.array(s.lazy(() => licenseOperationFailureSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        licenseOperationFailureList: "LicenseOperationFailureList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
