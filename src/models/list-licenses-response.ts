import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseSchema, type License } from "./license.js";

export type ListLicensesResponse = {
  /** License details. */
  licenses?: License[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLicensesResponseSchema: Schema<ListLicensesResponse> = s.object<ListLicensesResponse>(
  {
    licenses: s.optional(s.array(s.lazy(() => licenseSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      licenses: "Licenses",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
