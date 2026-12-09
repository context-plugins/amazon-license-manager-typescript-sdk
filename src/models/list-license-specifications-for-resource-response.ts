import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseSpecificationSchema, type LicenseSpecification } from "./license-specification.js";

export type ListLicenseSpecificationsForResourceResponse = {
  /** License configurations associated with a resource. */
  licenseSpecifications?: LicenseSpecification[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLicenseSpecificationsForResourceResponseSchema: Schema<ListLicenseSpecificationsForResourceResponse> =
  s.object<ListLicenseSpecificationsForResourceResponse>(
    {
      licenseSpecifications: s.optional(s.array(s.lazy(() => licenseSpecificationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        licenseSpecifications: "LicenseSpecifications",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
