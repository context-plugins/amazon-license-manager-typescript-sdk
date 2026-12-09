import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { licenseConversionTaskSchema, type LicenseConversionTask } from "./license-conversion-task.js";

export type ListLicenseConversionTasksResponse = {
  /** Information about the license configuration tasks for your account. */
  licenseConversionTasks?: LicenseConversionTask[];
  /** Token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLicenseConversionTasksResponseSchema: Schema<ListLicenseConversionTasksResponse> =
  s.object<ListLicenseConversionTasksResponse>(
    {
      licenseConversionTasks: s.optional(s.array(s.lazy(() => licenseConversionTaskSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        licenseConversionTasks: "LicenseConversionTasks",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
