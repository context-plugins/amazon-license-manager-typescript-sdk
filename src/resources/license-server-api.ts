import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createLicenseServerEndpointResponseSchema,
  type CreateLicenseServerEndpointResponse,
} from "../models/create-license-server-endpoint-response.js";
import {
  deleteLicenseServerEndpointResponseSchema,
  type DeleteLicenseServerEndpointResponse,
} from "../models/delete-license-server-endpoint-response.js";
import {
  licenseManagerUserSubscriptionsAccessDeniedExceptionSchema,
  type LicenseManagerUserSubscriptionsAccessDeniedException,
} from "../models/license-manager-user-subscriptions-access-denied-exception.js";
import {
  licenseManagerUserSubscriptionsConflictExceptionSchema,
  type LicenseManagerUserSubscriptionsConflictException,
} from "../models/license-manager-user-subscriptions-conflict-exception.js";
import {
  licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema,
  type LicenseManagerUserSubscriptionsResourceNotFoundException,
} from "../models/license-manager-user-subscriptions-resource-not-found-exception.js";
import {
  licenseServerCreateLicenseServerEndpointRequestSchema,
  type LicenseServerCreateLicenseServerEndpointRequest,
} from "../models/license-server-create-license-server-endpoint-request.js";
import {
  licenseServerDeleteLicenseServerEndpointRequestSchema,
  type LicenseServerDeleteLicenseServerEndpointRequest,
} from "../models/license-server-delete-license-server-endpoint-request.js";
import {
  licenseServerListLicenseServerEndpointsRequestSchema,
  type LicenseServerListLicenseServerEndpointsRequest,
} from "../models/license-server-list-license-server-endpoints-request.js";
import {
  listLicenseServerEndpointsResponseSchema,
  type ListLicenseServerEndpointsResponse,
} from "../models/list-license-server-endpoints-response.js";
import type { Servers } from "../servers.js";

export class LicenseServerApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create License Server Endpoint
   *
   * @remarks
   * Creates a network endpoint for the Remote Desktop Services (RDS) license server.
   *
   * @returns Success
   *
   * @throws {@link LicenseServerApi.CreateLicenseServerEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLicenseServerEndpoint(
    request: LicenseServerApi.CreateLicenseServerEndpointRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateLicenseServerEndpointResponse, LicenseServerApi.CreateLicenseServerEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsLicenseManagerIdentityProviderApi(
          "/license-server/CreateLicenseServerEndpoint",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => licenseServerCreateLicenseServerEndpointRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createLicenseServerEndpointResponseSchema },
        errorFactory: LicenseServerApi.CreateLicenseServerEndpointError,
      },
      options,
    );
  }

  /**
   * Delete License Server Endpoint
   *
   * @remarks
   * Deletes a LicenseServerEndpoint resource.
   *
   * @returns Success
   *
   * @throws {@link LicenseServerApi.DeleteLicenseServerEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLicenseServerEndpoint(
    request: LicenseServerApi.DeleteLicenseServerEndpointRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DeleteLicenseServerEndpointResponse, LicenseServerApi.DeleteLicenseServerEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsLicenseManagerIdentityProviderApi(
          "/license-server/DeleteLicenseServerEndpoint",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => licenseServerDeleteLicenseServerEndpointRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteLicenseServerEndpointResponseSchema },
        errorFactory: LicenseServerApi.DeleteLicenseServerEndpointError,
      },
      options,
    );
  }

  /**
   * List License Server Endpoints
   *
   * @remarks
   * List the Remote Desktop Services (RDS) License Server endpoints
   *
   * @returns Success
   *
   * @throws {@link LicenseServerApi.ListLicenseServerEndpointsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLicenseServerEndpoints(
    request: LicenseServerApi.ListLicenseServerEndpointsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListLicenseServerEndpointsResponse, LicenseServerApi.ListLicenseServerEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsLicenseManagerIdentityProviderApi(
          "/license-server/ListLicenseServerEndpoints",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => licenseServerListLicenseServerEndpointsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listLicenseServerEndpointsResponseSchema },
        errorFactory: LicenseServerApi.ListLicenseServerEndpointsError,
      },
      options,
    );
  }
}

export namespace LicenseServerApi {
  export type CreateLicenseServerEndpointRequest = {
    body?: LicenseServerCreateLicenseServerEndpointRequest;
  };

  export class CreateLicenseServerEndpointError extends ApiError {
    declare readonly payload:
      | Declared<
          "licenseManagerUserSubscriptionsAccessDeniedException",
          LicenseManagerUserSubscriptionsAccessDeniedException
        >
      | Declared<
          "licenseManagerUserSubscriptionsConflictException",
          LicenseManagerUserSubscriptionsConflictException
        >
      | Declared<
          "licenseManagerUserSubscriptionsResourceNotFoundException",
          LicenseManagerUserSubscriptionsResourceNotFoundException
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLicenseServerEndpointError> = [
      {
        on: 400,
        kind: "licenseManagerUserSubscriptionsAccessDeniedException",
        decode: { kind: "json", schema: licenseManagerUserSubscriptionsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "licenseManagerUserSubscriptionsConflictException",
        decode: { kind: "json", schema: licenseManagerUserSubscriptionsConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "licenseManagerUserSubscriptionsResourceNotFoundException",
        decode: { kind: "json", schema: licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DeleteLicenseServerEndpointRequest = {
    body?: LicenseServerDeleteLicenseServerEndpointRequest;
  };

  export class DeleteLicenseServerEndpointError extends ApiError {
    declare readonly payload:
      | Declared<
          "licenseManagerUserSubscriptionsAccessDeniedException",
          LicenseManagerUserSubscriptionsAccessDeniedException
        >
      | Declared<
          "licenseManagerUserSubscriptionsConflictException",
          LicenseManagerUserSubscriptionsConflictException
        >
      | Declared<
          "licenseManagerUserSubscriptionsResourceNotFoundException",
          LicenseManagerUserSubscriptionsResourceNotFoundException
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLicenseServerEndpointError> = [
      {
        on: 400,
        kind: "licenseManagerUserSubscriptionsAccessDeniedException",
        decode: { kind: "json", schema: licenseManagerUserSubscriptionsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "licenseManagerUserSubscriptionsConflictException",
        decode: { kind: "json", schema: licenseManagerUserSubscriptionsConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "licenseManagerUserSubscriptionsResourceNotFoundException",
        decode: { kind: "json", schema: licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListLicenseServerEndpointsRequest = {
    body?: LicenseServerListLicenseServerEndpointsRequest;
  };

  export class ListLicenseServerEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<
          "licenseManagerUserSubscriptionsAccessDeniedException",
          LicenseManagerUserSubscriptionsAccessDeniedException
        >
      | Declared<
          "licenseManagerUserSubscriptionsConflictException",
          LicenseManagerUserSubscriptionsConflictException
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLicenseServerEndpointsError> = [
      {
        on: 400,
        kind: "licenseManagerUserSubscriptionsAccessDeniedException",
        decode: { kind: "json", schema: licenseManagerUserSubscriptionsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "licenseManagerUserSubscriptionsConflictException",
        decode: { kind: "json", schema: licenseManagerUserSubscriptionsConflictExceptionSchema },
      },
    ];
  }
}
