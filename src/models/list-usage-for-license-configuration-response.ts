import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  licenseConfigurationUsageSchema,
  type LicenseConfigurationUsage,
} from "./license-configuration-usage.js";

export type ListUsageForLicenseConfigurationResponse = {
  /** Information about the license configurations. */
  licenseConfigurationUsageList?: LicenseConfigurationUsage[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUsageForLicenseConfigurationResponseSchema: Schema<ListUsageForLicenseConfigurationResponse> =
  s.object<ListUsageForLicenseConfigurationResponse>(
    {
      licenseConfigurationUsageList: s.optional(s.array(s.lazy(() => licenseConfigurationUsageSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        licenseConfigurationUsageList: "LicenseConfigurationUsageList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
