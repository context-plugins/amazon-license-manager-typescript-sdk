import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsLicenseManagerLicenseAssetGroupApiSchema,
  type XAmzTargetAwsLicenseManagerLicenseAssetGroupApi,
} from "../models/xamz-target-aws-license-manager-license-asset-group-api.js";
import {
  xAmzTargetDeleteLicenseAssetGroupSchema,
  type XAmzTargetDeleteLicenseAssetGroup,
} from "../models/xamz-target-delete-license-asset-group.js";
import {
  xAmzTargetGetLicenseAssetGroupSchema,
  type XAmzTargetGetLicenseAssetGroup,
} from "../models/xamz-target-get-license-asset-group.js";
import {
  xAmzTargetListLicenseAssetGroupsSchema,
  type XAmzTargetListLicenseAssetGroups,
} from "../models/xamz-target-list-license-asset-groups.js";
import {
  xAmzTargetUpdateLicenseAssetGroupSchema,
  type XAmzTargetUpdateLicenseAssetGroup,
} from "../models/xamz-target-update-license-asset-group.js";
import type { Servers } from "../servers.js";

export class LicenseAssetGroupApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create License Asset Group
   *
   * @remarks
   * Creates a license asset group.
   *
   * @returns Success
   *
   * @throws {@link LicenseAssetGroupApi.CreateLicenseAssetGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLicenseAssetGroup(
    request: LicenseAssetGroupApi.CreateLicenseAssetGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseAssetGroupApi.CreateLicenseAssetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateLicenseAssetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsLicenseManagerLicenseAssetGroupApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseAssetGroupApi.CreateLicenseAssetGroupError,
      },
      options,
    );
  }

  /**
   * Delete License Asset Group
   *
   * @remarks
   * Deletes a license asset group.
   *
   * @returns Success
   *
   * @throws {@link LicenseAssetGroupApi.DeleteLicenseAssetGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLicenseAssetGroup(
    request: LicenseAssetGroupApi.DeleteLicenseAssetGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseAssetGroupApi.DeleteLicenseAssetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteLicenseAssetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteLicenseAssetGroupSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseAssetGroupApi.DeleteLicenseAssetGroupError,
      },
      options,
    );
  }

  /**
   * Get License Asset Group
   *
   * @remarks
   * Gets a license asset group.
   *
   * @returns Success
   *
   * @throws {@link LicenseAssetGroupApi.GetLicenseAssetGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLicenseAssetGroup(
    request: LicenseAssetGroupApi.GetLicenseAssetGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseAssetGroupApi.GetLicenseAssetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLicenseAssetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetLicenseAssetGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseAssetGroupApi.GetLicenseAssetGroupError,
      },
      options,
    );
  }

  /**
   * List License Asset Groups
   *
   * @remarks
   * Lists license asset groups.
   *
   * @returns Success
   *
   * @throws {@link LicenseAssetGroupApi.ListLicenseAssetGroupsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLicenseAssetGroups(
    request: LicenseAssetGroupApi.ListLicenseAssetGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseAssetGroupApi.ListLicenseAssetGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListLicenseAssetGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListLicenseAssetGroupsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseAssetGroupApi.ListLicenseAssetGroupsError,
      },
      options,
    );
  }

  /**
   * Update License Asset Group
   *
   * @remarks
   * Updates a license asset group.
   *
   * @returns Success
   *
   * @throws {@link LicenseAssetGroupApi.UpdateLicenseAssetGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLicenseAssetGroup(
    request: LicenseAssetGroupApi.UpdateLicenseAssetGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseAssetGroupApi.UpdateLicenseAssetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateLicenseAssetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateLicenseAssetGroupSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseAssetGroupApi.UpdateLicenseAssetGroupError,
      },
      options,
    );
  }
}

export namespace LicenseAssetGroupApi {
  export type CreateLicenseAssetGroupRequestParams = {
    xAmzTarget: XAmzTargetAwsLicenseManagerLicenseAssetGroupApi;
  };

  export class CreateLicenseAssetGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLicenseAssetGroupError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLicenseAssetGroupRequestParams = {
    xAmzTarget: XAmzTargetDeleteLicenseAssetGroup;
  };

  export class DeleteLicenseAssetGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLicenseAssetGroupError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetLicenseAssetGroupRequestParams = {
    xAmzTarget: XAmzTargetGetLicenseAssetGroup;
  };

  export class GetLicenseAssetGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLicenseAssetGroupError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListLicenseAssetGroupsRequestParams = {
    xAmzTarget: XAmzTargetListLicenseAssetGroups;
  };

  export class ListLicenseAssetGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLicenseAssetGroupsError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateLicenseAssetGroupRequestParams = {
    xAmzTarget: XAmzTargetUpdateLicenseAssetGroup;
  };

  export class UpdateLicenseAssetGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLicenseAssetGroupError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
