import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  licenseConfigurationAssociationSchema,
  type LicenseConfigurationAssociation,
} from "./license-configuration-association.js";

export type ListAssociationsForLicenseConfigurationResponse = {
  /** Information about the associations for the license configuration. */
  licenseConfigurationAssociations?: LicenseConfigurationAssociation[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssociationsForLicenseConfigurationResponseSchema: Schema<ListAssociationsForLicenseConfigurationResponse> =
  s.object<ListAssociationsForLicenseConfigurationResponse>(
    {
      licenseConfigurationAssociations: s.optional(
        s.array(s.lazy(() => licenseConfigurationAssociationSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        licenseConfigurationAssociations: "LicenseConfigurationAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
