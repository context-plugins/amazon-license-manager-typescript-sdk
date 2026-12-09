import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseSpecificationSchema, type LicenseSpecification } from "./license-specification.js";

export type UpdateLicenseSpecificationsForResourceRequest = {
  /** Amazon Resource Name (ARN) of the Amazon Web Services resource. */
  resourceArn: string;
  /** ARNs of the license configurations to add. */
  addLicenseSpecifications?: LicenseSpecification[];
  /** ARNs of the license configurations to remove. */
  removeLicenseSpecifications?: LicenseSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLicenseSpecificationsForResourceRequestSchema: Schema<UpdateLicenseSpecificationsForResourceRequest> =
  s.object<UpdateLicenseSpecificationsForResourceRequest>(
    {
      resourceArn: s.string(),
      addLicenseSpecifications: s.optional(s.array(s.lazy(() => licenseSpecificationSchema))),
      removeLicenseSpecifications: s.optional(s.array(s.lazy(() => licenseSpecificationSchema))),
      _keysMap: {
        resourceArn: "ResourceArn",
        addLicenseSpecifications: "AddLicenseSpecifications",
        removeLicenseSpecifications: "RemoveLicenseSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
