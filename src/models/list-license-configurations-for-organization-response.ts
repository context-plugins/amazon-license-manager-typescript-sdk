import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseConfigurationSchema, type LicenseConfiguration } from "./license-configuration.js";

export type ListLicenseConfigurationsForOrganizationResponse = {
  /** License configurations. */
  licenseConfigurations?: LicenseConfiguration[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLicenseConfigurationsForOrganizationResponseSchema: Schema<ListLicenseConfigurationsForOrganizationResponse> =
  s.object<ListLicenseConfigurationsForOrganizationResponse>(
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
