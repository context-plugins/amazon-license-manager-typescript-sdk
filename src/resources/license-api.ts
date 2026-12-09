import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsLicenseManagerLicenseApiSchema,
  type XAmzTargetAwsLicenseManagerLicenseApi,
} from "../models/xamz-target-aws-license-manager-license-api.js";
import {
  xAmzTargetDeleteLicenseSchema,
  type XAmzTargetDeleteLicense,
} from "../models/xamz-target-delete-license.js";
import { xAmzTargetGetLicenseSchema, type XAmzTargetGetLicense } from "../models/xamz-target-get-license.js";
import {
  xAmzTargetListLicensesSchema,
  type XAmzTargetListLicenses,
} from "../models/xamz-target-list-licenses.js";
import type { Servers } from "../servers.js";

export class LicenseApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create License
   *
   * @remarks
   * Creates a license.
   *
   * @returns Success
   *
   * @throws {@link LicenseApi.CreateLicenseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLicense(
    request: LicenseApi.CreateLicenseRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseApi.CreateLicenseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateLicense"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsLicenseManagerLicenseApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseApi.CreateLicenseError,
      },
      options,
    );
  }

  /**
   * Delete License
   *
   * @remarks
   * Deletes the specified license.
   *
   * @returns Success
   *
   * @throws {@link LicenseApi.DeleteLicenseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLicense(
    request: LicenseApi.DeleteLicenseRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseApi.DeleteLicenseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteLicense"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteLicenseSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseApi.DeleteLicenseError,
      },
      options,
    );
  }

  /**
   * Get License
   *
   * @remarks
   * Gets detailed information about the specified license.
   *
   * @returns Success
   *
   * @throws {@link LicenseApi.GetLicenseError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLicense(
    request: LicenseApi.GetLicenseRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseApi.GetLicenseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLicense"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetLicenseSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseApi.GetLicenseError,
      },
      options,
    );
  }

  /**
   * List Licenses
   *
   * @remarks
   * Lists the licenses for your account.
   *
   * @returns Success
   *
   * @throws {@link LicenseApi.ListLicensesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLicenses(
    request: LicenseApi.ListLicensesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseApi.ListLicensesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListLicenses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListLicensesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseApi.ListLicensesError,
      },
      options,
    );
  }
}

export namespace LicenseApi {
  export type CreateLicenseRequestParams = {
    xAmzTarget: XAmzTargetAwsLicenseManagerLicenseApi;
  };

  export class CreateLicenseError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error308", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLicenseError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 308, kind: "error308", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLicenseRequestParams = {
    xAmzTarget: XAmzTargetDeleteLicense;
  };

  export class DeleteLicenseError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error308", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLicenseError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 308, kind: "error308", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetLicenseRequestParams = {
    xAmzTarget: XAmzTargetGetLicense;
  };

  export class GetLicenseError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLicenseError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListLicensesRequestParams = {
    xAmzTarget: XAmzTargetListLicenses;
  };

  export class ListLicensesError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLicensesError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
