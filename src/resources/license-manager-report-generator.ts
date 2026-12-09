import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApiSchema,
  type XAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApi,
} from "../models/xamz-target-aws-license-manager-license-manager-report-generator-api.js";
import {
  xAmzTargetDeleteLicenseManagerReportGeneratorSchema,
  type XAmzTargetDeleteLicenseManagerReportGenerator,
} from "../models/xamz-target-delete-license-manager-report-generator.js";
import {
  xAmzTargetGetLicenseManagerReportGeneratorSchema,
  type XAmzTargetGetLicenseManagerReportGenerator,
} from "../models/xamz-target-get-license-manager-report-generator.js";
import {
  xAmzTargetListLicenseManagerReportGeneratorsSchema,
  type XAmzTargetListLicenseManagerReportGenerators,
} from "../models/xamz-target-list-license-manager-report-generators.js";
import {
  xAmzTargetUpdateLicenseManagerReportGeneratorSchema,
  type XAmzTargetUpdateLicenseManagerReportGenerator,
} from "../models/xamz-target-update-license-manager-report-generator.js";
import type { Servers } from "../servers.js";

export class LicenseManagerReportGenerator {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create License Manager Report Generator
   *
   * @remarks
   * Creates a report generator.
   *
   * @returns Success
   *
   * @throws {@link LicenseManagerReportGenerator.CreateLicenseManagerReportGeneratorError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLicenseManagerReportGenerator(
    request: LicenseManagerReportGenerator.CreateLicenseManagerReportGeneratorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseManagerReportGenerator.CreateLicenseManagerReportGeneratorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateLicenseManagerReportGenerator"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseManagerReportGenerator.CreateLicenseManagerReportGeneratorError,
      },
      options,
    );
  }

  /**
   * Delete License Manager Report Generator
   *
   * @remarks
   * Deletes the specified report generator. This action deletes the report generator, which stops
   * it from generating future reports. The action cannot be reversed. It has no effect on the
   * previous reports from this generator.
   *
   * @returns Success
   *
   * @throws {@link LicenseManagerReportGenerator.DeleteLicenseManagerReportGeneratorError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLicenseManagerReportGenerator(
    request: LicenseManagerReportGenerator.DeleteLicenseManagerReportGeneratorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseManagerReportGenerator.DeleteLicenseManagerReportGeneratorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteLicenseManagerReportGenerator"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteLicenseManagerReportGeneratorSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseManagerReportGenerator.DeleteLicenseManagerReportGeneratorError,
      },
      options,
    );
  }

  /**
   * Get License Manager Report Generator
   *
   * @remarks
   * Gets information about the specified report generator.
   *
   * @returns Success
   *
   * @throws {@link LicenseManagerReportGenerator.GetLicenseManagerReportGeneratorError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLicenseManagerReportGenerator(
    request: LicenseManagerReportGenerator.GetLicenseManagerReportGeneratorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseManagerReportGenerator.GetLicenseManagerReportGeneratorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLicenseManagerReportGenerator"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetLicenseManagerReportGeneratorSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseManagerReportGenerator.GetLicenseManagerReportGeneratorError,
      },
      options,
    );
  }

  /**
   * List License Manager Report Generators
   *
   * @remarks
   * Lists the report generators for your account.
   *
   * @returns Success
   *
   * @throws {@link LicenseManagerReportGenerator.ListLicenseManagerReportGeneratorsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLicenseManagerReportGenerators(
    request: LicenseManagerReportGenerator.ListLicenseManagerReportGeneratorsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseManagerReportGenerator.ListLicenseManagerReportGeneratorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListLicenseManagerReportGenerators"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListLicenseManagerReportGeneratorsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseManagerReportGenerator.ListLicenseManagerReportGeneratorsError,
      },
      options,
    );
  }

  /**
   * Update License Manager Report Generator
   *
   * @remarks
   * Updates a report generator. After you make changes to a report generator, it starts generating
   * new reports within 60 minutes of being updated.
   *
   * @returns Success
   *
   * @throws {@link LicenseManagerReportGenerator.UpdateLicenseManagerReportGeneratorError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLicenseManagerReportGenerator(
    request: LicenseManagerReportGenerator.UpdateLicenseManagerReportGeneratorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseManagerReportGenerator.UpdateLicenseManagerReportGeneratorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateLicenseManagerReportGenerator"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateLicenseManagerReportGeneratorSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseManagerReportGenerator.UpdateLicenseManagerReportGeneratorError,
      },
      options,
    );
  }
}

export namespace LicenseManagerReportGenerator {
  export type CreateLicenseManagerReportGeneratorRequestParams = {
    xAmzTarget: XAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApi;
  };

  export class CreateLicenseManagerReportGeneratorError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLicenseManagerReportGeneratorError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLicenseManagerReportGeneratorRequestParams = {
    xAmzTarget: XAmzTargetDeleteLicenseManagerReportGenerator;
  };

  export class DeleteLicenseManagerReportGeneratorError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLicenseManagerReportGeneratorError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetLicenseManagerReportGeneratorRequestParams = {
    xAmzTarget: XAmzTargetGetLicenseManagerReportGenerator;
  };

  export class GetLicenseManagerReportGeneratorError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLicenseManagerReportGeneratorError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListLicenseManagerReportGeneratorsRequestParams = {
    xAmzTarget: XAmzTargetListLicenseManagerReportGenerators;
  };

  export class ListLicenseManagerReportGeneratorsError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLicenseManagerReportGeneratorsError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateLicenseManagerReportGeneratorRequestParams = {
    xAmzTarget: XAmzTargetUpdateLicenseManagerReportGenerator;
  };

  export class UpdateLicenseManagerReportGeneratorError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLicenseManagerReportGeneratorError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
