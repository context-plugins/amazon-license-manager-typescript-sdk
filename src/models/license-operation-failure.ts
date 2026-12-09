import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataSchema, type Metadata } from "./metadata.js";
import {
  resourceTypeLicenseOperationFailureSchema,
  type ResourceTypeLicenseOperationFailure,
} from "./resource-type-license-operation-failure.js";

export type LicenseOperationFailure = {
  /** Amazon Resource Name (ARN) of the resource. */
  resourceArn?: string;
  /** Resource type. */
  resourceType?: ResourceTypeLicenseOperationFailure;
  /** Error message. */
  errorMessage?: string;
  /** Failure time. */
  failureTime?: Date;
  /** Name of the operation. */
  operationName?: string;
  /** ID of the Amazon Web Services account that owns the resource. */
  resourceOwnerId?: string;
  /** The requester is "License Manager Automated Discovery". */
  operationRequestedBy?: string;
  /** Reserved. */
  metadataList?: Metadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseOperationFailureSchema: Schema<LicenseOperationFailure> =
  s.object<LicenseOperationFailure>(
    {
      resourceArn: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeLicenseOperationFailureSchema)),
      errorMessage: s.optional(s.string()),
      failureTime: s.optional(s.dateTime()),
      operationName: s.optional(s.string()),
      resourceOwnerId: s.optional(s.string()),
      operationRequestedBy: s.optional(s.string()),
      metadataList: s.optional(s.array(s.lazy(() => metadataSchema))),
      _keysMap: {
        resourceArn: "ResourceArn",
        resourceType: "ResourceType",
        errorMessage: "ErrorMessage",
        failureTime: "FailureTime",
        operationName: "OperationName",
        resourceOwnerId: "ResourceOwnerId",
        operationRequestedBy: "OperationRequestedBy",
        metadataList: "MetadataList",
      },
    },
    { additionalProperties: s.json() },
  );
