import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteLicenseResponseSchema,
  type StatusDeleteLicenseResponse,
} from "./status-delete-license-response.js";

export type DeleteLicenseResponse = {
  /** License status. */
  status?: StatusDeleteLicenseResponse;
  /** Date when the license is deleted. */
  deletionDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLicenseResponseSchema: Schema<DeleteLicenseResponse> = s.object<DeleteLicenseResponse>(
  {
    status: s.optional(s.lazy(() => statusDeleteLicenseResponseSchema)),
    deletionDate: s.optional(s.string()),
    _keysMap: {
      status: "Status",
      deletionDate: "DeletionDate",
    },
  },
  { additionalProperties: s.json() },
);
