import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetCreateGrantSchema,
  type XAmzTargetCreateGrant,
} from "../models/xamz-target-create-grant.js";
import {
  xAmzTargetDeleteGrantSchema,
  type XAmzTargetDeleteGrant,
} from "../models/xamz-target-delete-grant.js";
import { xAmzTargetGetGrantSchema, type XAmzTargetGetGrant } from "../models/xamz-target-get-grant.js";
import {
  xAmzTargetRejectGrantSchema,
  type XAmzTargetRejectGrant,
} from "../models/xamz-target-reject-grant.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class GrantApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Grant
   *
   * @remarks
   * Accepts the specified grant.
   *
   * @returns Success
   *
   * @throws {@link GrantApi.AcceptGrantError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acceptGrant(
    request: GrantApi.AcceptGrantRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GrantApi.AcceptGrantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AcceptGrant"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GrantApi.AcceptGrantError,
      },
      options,
    );
  }

  /**
   * Create Grant
   *
   * @remarks
   * Creates a grant for the specified license. A grant shares the use of license entitlements with
   * a specific Amazon Web Services account, an organization, or an organizational unit (OU). For
   * more information, see Granted licenses in License Manager in the License Manager User Guide.
   * Set the type of grant with the GrantType field: BuyerGrant - The default grant type, created by
   * the seller when a customer subscribes to a product. The seller creates a license for the
   * subscription and a buyer grant for the customer. With a buyer grant, the customer can use,
   * consume, and distribute the license, according to the permissions the seller sets in the
   * product contract. DelegateGrant - A delegate grant gives the grantee read-only visibility into
   * the licenses and grants that you have distributed to buyers for a product. The grantee can
   * monitor that activity on your behalf, and can also listen for the related Amazon EventBridge
   * events. A delegate grant conveys no entitlement to use the licenses, and its only allowed
   * operation is ListReceivedLicenses. You must create the delegate grant, and its license, from
   * the same Amazon Web Services account that you used to create those buyer licenses and grants
   *
   * @returns Success
   *
   * @throws {@link GrantApi.CreateGrantError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createGrant(
    request: GrantApi.CreateGrantRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GrantApi.CreateGrantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateGrant"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateGrantSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GrantApi.CreateGrantError,
      },
      options,
    );
  }

  /**
   * Delete Grant
   *
   * @remarks
   * Deletes the specified grant.
   *
   * @returns Success
   *
   * @throws {@link GrantApi.DeleteGrantError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteGrant(
    request: GrantApi.DeleteGrantRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GrantApi.DeleteGrantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteGrant"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteGrantSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GrantApi.DeleteGrantError,
      },
      options,
    );
  }

  /**
   * Get Grant
   *
   * @remarks
   * Gets detailed information about the specified grant.
   *
   * @returns Success
   *
   * @throws {@link GrantApi.GetGrantError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getGrant(
    request: GrantApi.GetGrantRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GrantApi.GetGrantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetGrant"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetGrantSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GrantApi.GetGrantError,
      },
      options,
    );
  }

  /**
   * Reject Grant
   *
   * @remarks
   * Rejects the specified grant.
   *
   * @returns Success
   *
   * @throws {@link GrantApi.RejectGrantError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rejectGrant(
    request: GrantApi.RejectGrantRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GrantApi.RejectGrantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RejectGrant"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRejectGrantSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: GrantApi.RejectGrantError,
      },
      options,
    );
  }
}

export namespace GrantApi {
  export type AcceptGrantRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class AcceptGrantError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AcceptGrantError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateGrantRequestParams = {
    xAmzTarget: XAmzTargetCreateGrant;
  };

  export class CreateGrantError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGrantError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteGrantRequestParams = {
    xAmzTarget: XAmzTargetDeleteGrant;
  };

  export class DeleteGrantError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGrantError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetGrantRequestParams = {
    xAmzTarget: XAmzTargetGetGrant;
  };

  export class GetGrantError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGrantError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RejectGrantRequestParams = {
    xAmzTarget: XAmzTargetRejectGrant;
  };

  export class RejectGrantError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RejectGrantError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
