import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { grantedLicenseSchema, type GrantedLicense } from "./granted-license.js";

export type ListReceivedLicensesForOrganizationResponse = {
  /** Lists the licenses the organization has received. */
  licenses?: GrantedLicense[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReceivedLicensesForOrganizationResponseSchema: Schema<ListReceivedLicensesForOrganizationResponse> =
  s.object<ListReceivedLicensesForOrganizationResponse>(
    {
      licenses: s.optional(s.array(s.lazy(() => grantedLicenseSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        licenses: "Licenses",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
