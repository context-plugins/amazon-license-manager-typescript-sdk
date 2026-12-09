import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseConfigurationSchema, type LicenseConfiguration } from "./license-configuration.js";

export type ListLicenseConfigurationsResponse = {
  /** Information about the license configurations. */
  licenseConfigurations?: LicenseConfiguration[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLicenseConfigurationsResponseSchema: Schema<ListLicenseConfigurationsResponse> =
  s.object<ListLicenseConfigurationsResponse>(
    {
      licenseConfigurations: s.optional(s.array(s.lazy(() => licenseConfigurationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        licenseConfigurations: "LicenseConfigurations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
