import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  deregisterIdentityProviderResponseSchema,
  type DeregisterIdentityProviderResponse,
} from "../models/deregister-identity-provider-response.js";
import {
  identityProviderDeregisterIdentityProviderRequestSchema,
  type IdentityProviderDeregisterIdentityProviderRequest,
} from "../models/identity-provider-deregister-identity-provider-request.js";
import {
  identityProviderListIdentityProvidersRequestSchema,
  type IdentityProviderListIdentityProvidersRequest,
} from "../models/identity-provider-list-identity-providers-request.js";
import {
  identityProviderRegisterIdentityProviderRequestSchema,
  type IdentityProviderRegisterIdentityProviderRequest,
} from "../models/identity-provider-register-identity-provider-request.js";
import {
  identityProviderUpdateIdentityProviderSettingsRequestSchema,
  type IdentityProviderUpdateIdentityProviderSettingsRequest,
} from "../models/identity-provider-update-identity-provider-settings-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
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
  listIdentityProvidersResponseSchema,
  type ListIdentityProvidersResponse,
} from "../models/list-identity-providers-response.js";
import {
  registerIdentityProviderResponseSchema,
  type RegisterIdentityProviderResponse,
} from "../models/register-identity-provider-response.js";
import {
  updateIdentityProviderSettingsResponseSchema,
  type UpdateIdentityProviderSettingsResponse,
} from "../models/update-identity-provider-settings-response.js";
import type { Servers } from "../servers.js";

export class IdentityProviderApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Deregister Identity Provider
   *
   * @remarks
   * Deregisters the Active Directory identity provider from License Manager user-based
   * subscriptions.
   *
   * @returns Success
   *
   * @throws {@link IdentityProviderApi.DeregisterIdentityProviderError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deregisterIdentityProvider(
    request: IdentityProviderApi.DeregisterIdentityProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DeregisterIdentityProviderResponse, IdentityProviderApi.DeregisterIdentityProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsLicenseManagerIdentityProviderApi(
          "/identity-provider/DeregisterIdentityProvider",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identityProviderDeregisterIdentityProviderRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deregisterIdentityProviderResponseSchema },
        errorFactory: IdentityProviderApi.DeregisterIdentityProviderError,
      },
      options,
    );
  }

  /**
   * List Identity Providers
   *
   * @remarks
   * Lists the Active Directory identity providers for user-based subscriptions.
   *
   * @returns Success
   *
   * @throws {@link IdentityProviderApi.ListIdentityProvidersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIdentityProviders(
    request: IdentityProviderApi.ListIdentityProvidersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListIdentityProvidersResponse, IdentityProviderApi.ListIdentityProvidersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsLicenseManagerIdentityProviderApi(
          "/identity-provider/ListIdentityProviders",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identityProviderListIdentityProvidersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listIdentityProvidersResponseSchema },
        errorFactory: IdentityProviderApi.ListIdentityProvidersError,
      },
      options,
    );
  }

  /**
   * Register Identity Provider
   *
   * @remarks
   * Registers an identity provider for user-based subscriptions.
   *
   * @returns Success
   *
   * @throws {@link IdentityProviderApi.RegisterIdentityProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerIdentityProvider(
    request: IdentityProviderApi.RegisterIdentityProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RegisterIdentityProviderResponse, IdentityProviderApi.RegisterIdentityProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsLicenseManagerIdentityProviderApi(
          "/identity-provider/RegisterIdentityProvider",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identityProviderRegisterIdentityProviderRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: registerIdentityProviderResponseSchema },
        errorFactory: IdentityProviderApi.RegisterIdentityProviderError,
      },
      options,
    );
  }

  /**
   * Update Identity Provider Settings
   *
   * @remarks
   * Updates additional product configuration settings for the registered identity provider.
   *
   * @returns Success
   *
   * @throws {@link IdentityProviderApi.UpdateIdentityProviderSettingsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateIdentityProviderSettings(
    request: IdentityProviderApi.UpdateIdentityProviderSettingsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    UpdateIdentityProviderSettingsResponse,
    IdentityProviderApi.UpdateIdentityProviderSettingsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsLicenseManagerIdentityProviderApi(
          "/identity-provider/UpdateIdentityProviderSettings",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identityProviderUpdateIdentityProviderSettingsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateIdentityProviderSettingsResponseSchema },
        errorFactory: IdentityProviderApi.UpdateIdentityProviderSettingsError,
      },
      options,
    );
  }
}

export namespace IdentityProviderApi {
  export type DeregisterIdentityProviderRequest = {
    body?: IdentityProviderDeregisterIdentityProviderRequest;
  };

  export class DeregisterIdentityProviderError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeregisterIdentityProviderError> = [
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

  export type ListIdentityProvidersRequest = {
    body?: IdentityProviderListIdentityProvidersRequest;
  };

  export class ListIdentityProvidersError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListIdentityProvidersError> = [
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

  export type RegisterIdentityProviderRequest = {
    body?: IdentityProviderRegisterIdentityProviderRequest;
  };

  export class RegisterIdentityProviderError extends ApiError {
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

    static readonly errors: ErrorDecoders<RegisterIdentityProviderError> = [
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

  export type UpdateIdentityProviderSettingsRequest = {
    body?: IdentityProviderUpdateIdentityProviderSettingsRequest;
  };

  export class UpdateIdentityProviderSettingsError extends ApiError {
    declare readonly payload:
      | Declared<
          "licenseManagerUserSubscriptionsAccessDeniedException",
          LicenseManagerUserSubscriptionsAccessDeniedException
        >
      | Declared<"internalServerException", InternalServerException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIdentityProviderSettingsError> = [
      {
        on: 400,
        kind: "licenseManagerUserSubscriptionsAccessDeniedException",
        decode: { kind: "json", schema: licenseManagerUserSubscriptionsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
    ];
  }
}
