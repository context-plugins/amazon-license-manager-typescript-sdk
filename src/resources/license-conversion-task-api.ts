import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsLicenseManagerLicenseConversionTaskApiSchema,
  type XAmzTargetAwsLicenseManagerLicenseConversionTaskApi,
} from "../models/xamz-target-aws-license-manager-license-conversion-task-api.js";
import {
  xAmzTargetGetLicenseConversionTaskSchema,
  type XAmzTargetGetLicenseConversionTask,
} from "../models/xamz-target-get-license-conversion-task.js";
import {
  xAmzTargetListLicenseConversionTasksSchema,
  type XAmzTargetListLicenseConversionTasks,
} from "../models/xamz-target-list-license-conversion-tasks.js";
import type { Servers } from "../servers.js";

export class LicenseConversionTaskApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create License Conversion Task For Resource
   *
   * @remarks
   * Creates a new license conversion task.
   *
   * @returns Success
   *
   * @throws {@link LicenseConversionTaskApi.CreateLicenseConversionTaskForResourceError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLicenseConversionTaskForResource(
    request: LicenseConversionTaskApi.CreateLicenseConversionTaskForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseConversionTaskApi.CreateLicenseConversionTaskForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateLicenseConversionTaskForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsLicenseManagerLicenseConversionTaskApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseConversionTaskApi.CreateLicenseConversionTaskForResourceError,
      },
      options,
    );
  }

  /**
   * Get License Conversion Task
   *
   * @remarks
   * Gets information about the specified license type conversion task.
   *
   * @returns Success
   *
   * @throws {@link LicenseConversionTaskApi.GetLicenseConversionTaskError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLicenseConversionTask(
    request: LicenseConversionTaskApi.GetLicenseConversionTaskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseConversionTaskApi.GetLicenseConversionTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLicenseConversionTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetLicenseConversionTaskSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseConversionTaskApi.GetLicenseConversionTaskError,
      },
      options,
    );
  }

  /**
   * List License Conversion Tasks
   *
   * @remarks
   * Lists the license type conversion tasks for your account.
   *
   * @returns Success
   *
   * @throws {@link LicenseConversionTaskApi.ListLicenseConversionTasksError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLicenseConversionTasks(
    request: LicenseConversionTaskApi.ListLicenseConversionTasksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseConversionTaskApi.ListLicenseConversionTasksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListLicenseConversionTasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListLicenseConversionTasksSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseConversionTaskApi.ListLicenseConversionTasksError,
      },
      options,
    );
  }
}

export namespace LicenseConversionTaskApi {
  export type CreateLicenseConversionTaskForResourceRequestParams = {
    xAmzTarget: XAmzTargetAwsLicenseManagerLicenseConversionTaskApi;
  };

  export class CreateLicenseConversionTaskForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLicenseConversionTaskForResourceError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetLicenseConversionTaskRequestParams = {
    xAmzTarget: XAmzTargetGetLicenseConversionTask;
  };

  export class GetLicenseConversionTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLicenseConversionTaskError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListLicenseConversionTasksRequestParams = {
    xAmzTarget: XAmzTargetListLicenseConversionTasks;
  };

  export class ListLicenseConversionTasksError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLicenseConversionTasksError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
