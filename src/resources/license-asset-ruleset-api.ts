import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsLicenseManagerLicenseAssetRulesetApiSchema,
  type XAmzTargetAwsLicenseManagerLicenseAssetRulesetApi,
} from "../models/xamz-target-aws-license-manager-license-asset-ruleset-api.js";
import {
  xAmzTargetDeleteLicenseAssetRulesetSchema,
  type XAmzTargetDeleteLicenseAssetRuleset,
} from "../models/xamz-target-delete-license-asset-ruleset.js";
import {
  xAmzTargetGetLicenseAssetRulesetSchema,
  type XAmzTargetGetLicenseAssetRuleset,
} from "../models/xamz-target-get-license-asset-ruleset.js";
import {
  xAmzTargetListLicenseAssetRulesetsSchema,
  type XAmzTargetListLicenseAssetRulesets,
} from "../models/xamz-target-list-license-asset-rulesets.js";
import {
  xAmzTargetUpdateLicenseAssetRulesetSchema,
  type XAmzTargetUpdateLicenseAssetRuleset,
} from "../models/xamz-target-update-license-asset-ruleset.js";
import type { Servers } from "../servers.js";

export class LicenseAssetRulesetApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create License Asset Ruleset
   *
   * @remarks
   * Creates a license asset ruleset.
   *
   * @returns Success
   *
   * @throws {@link LicenseAssetRulesetApi.CreateLicenseAssetRulesetError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLicenseAssetRuleset(
    request: LicenseAssetRulesetApi.CreateLicenseAssetRulesetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseAssetRulesetApi.CreateLicenseAssetRulesetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateLicenseAssetRuleset"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsLicenseManagerLicenseAssetRulesetApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseAssetRulesetApi.CreateLicenseAssetRulesetError,
      },
      options,
    );
  }

  /**
   * Delete License Asset Ruleset
   *
   * @remarks
   * Deletes a license asset ruleset.
   *
   * @returns Success
   *
   * @throws {@link LicenseAssetRulesetApi.DeleteLicenseAssetRulesetError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLicenseAssetRuleset(
    request: LicenseAssetRulesetApi.DeleteLicenseAssetRulesetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseAssetRulesetApi.DeleteLicenseAssetRulesetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteLicenseAssetRuleset"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteLicenseAssetRulesetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseAssetRulesetApi.DeleteLicenseAssetRulesetError,
      },
      options,
    );
  }

  /**
   * Get License Asset Ruleset
   *
   * @remarks
   * Gets a license asset ruleset.
   *
   * @returns Success
   *
   * @throws {@link LicenseAssetRulesetApi.GetLicenseAssetRulesetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLicenseAssetRuleset(
    request: LicenseAssetRulesetApi.GetLicenseAssetRulesetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseAssetRulesetApi.GetLicenseAssetRulesetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLicenseAssetRuleset"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetLicenseAssetRulesetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseAssetRulesetApi.GetLicenseAssetRulesetError,
      },
      options,
    );
  }

  /**
   * List License Asset Rulesets
   *
   * @remarks
   * Lists license asset rulesets.
   *
   * @returns Success
   *
   * @throws {@link LicenseAssetRulesetApi.ListLicenseAssetRulesetsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLicenseAssetRulesets(
    request: LicenseAssetRulesetApi.ListLicenseAssetRulesetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseAssetRulesetApi.ListLicenseAssetRulesetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListLicenseAssetRulesets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListLicenseAssetRulesetsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseAssetRulesetApi.ListLicenseAssetRulesetsError,
      },
      options,
    );
  }

  /**
   * Update License Asset Ruleset
   *
   * @remarks
   * Updates a license asset ruleset.
   *
   * @returns Success
   *
   * @throws {@link LicenseAssetRulesetApi.UpdateLicenseAssetRulesetError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLicenseAssetRuleset(
    request: LicenseAssetRulesetApi.UpdateLicenseAssetRulesetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseAssetRulesetApi.UpdateLicenseAssetRulesetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateLicenseAssetRuleset"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateLicenseAssetRulesetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseAssetRulesetApi.UpdateLicenseAssetRulesetError,
      },
      options,
    );
  }
}

export namespace LicenseAssetRulesetApi {
  export type CreateLicenseAssetRulesetRequestParams = {
    xAmzTarget: XAmzTargetAwsLicenseManagerLicenseAssetRulesetApi;
  };

  export class CreateLicenseAssetRulesetError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLicenseAssetRulesetError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLicenseAssetRulesetRequestParams = {
    xAmzTarget: XAmzTargetDeleteLicenseAssetRuleset;
  };

  export class DeleteLicenseAssetRulesetError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLicenseAssetRulesetError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetLicenseAssetRulesetRequestParams = {
    xAmzTarget: XAmzTargetGetLicenseAssetRuleset;
  };

  export class GetLicenseAssetRulesetError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLicenseAssetRulesetError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListLicenseAssetRulesetsRequestParams = {
    xAmzTarget: XAmzTargetListLicenseAssetRulesets;
  };

  export class ListLicenseAssetRulesetsError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLicenseAssetRulesetsError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateLicenseAssetRulesetRequestParams = {
    xAmzTarget: XAmzTargetUpdateLicenseAssetRuleset;
  };

  export class UpdateLicenseAssetRulesetError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLicenseAssetRulesetError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
