import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  getRegisteredSubscriptionProviderResponseSchema,
  type GetRegisteredSubscriptionProviderResponse,
} from "../models/get-registered-subscription-provider-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  licenseManagerLinuxSubscriptionsGetServiceSettingsResponseSchema,
  type LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse,
} from "../models/license-manager-linux-subscriptions-get-service-settings-response.js";
import {
  licenseManagerLinuxSubscriptionsResourceNotFoundExceptionSchema,
  type LicenseManagerLinuxSubscriptionsResourceNotFoundException,
} from "../models/license-manager-linux-subscriptions-resource-not-found-exception.js";
import {
  licenseManagerLinuxSubscriptionsUpdateServiceSettingsResponseSchema,
  type LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse,
} from "../models/license-manager-linux-subscriptions-update-service-settings-response.js";
import {
  listLinuxSubscriptionInstancesResponseSchema,
  type ListLinuxSubscriptionInstancesResponse,
} from "../models/list-linux-subscription-instances-response.js";
import {
  listLinuxSubscriptionsResponseSchema,
  type ListLinuxSubscriptionsResponse,
} from "../models/list-linux-subscriptions-response.js";
import {
  listRegisteredSubscriptionProvidersResponseSchema,
  type ListRegisteredSubscriptionProvidersResponse,
} from "../models/list-registered-subscription-providers-response.js";
import {
  registerSubscriptionProviderResponseSchema,
  type RegisterSubscriptionProviderResponse,
} from "../models/register-subscription-provider-response.js";
import {
  subscriptionDeregisterSubscriptionProviderRequestSchema,
  type SubscriptionDeregisterSubscriptionProviderRequest,
} from "../models/subscription-deregister-subscription-provider-request.js";
import {
  subscriptionGetRegisteredSubscriptionProviderRequestSchema,
  type SubscriptionGetRegisteredSubscriptionProviderRequest,
} from "../models/subscription-get-registered-subscription-provider-request.js";
import {
  subscriptionListLinuxSubscriptionInstancesRequestSchema,
  type SubscriptionListLinuxSubscriptionInstancesRequest,
} from "../models/subscription-list-linux-subscription-instances-request.js";
import {
  subscriptionListLinuxSubscriptionsRequestSchema,
  type SubscriptionListLinuxSubscriptionsRequest,
} from "../models/subscription-list-linux-subscriptions-request.js";
import {
  subscriptionListRegisteredSubscriptionProvidersRequestSchema,
  type SubscriptionListRegisteredSubscriptionProvidersRequest,
} from "../models/subscription-list-registered-subscription-providers-request.js";
import {
  subscriptionRegisterSubscriptionProviderRequestSchema,
  type SubscriptionRegisterSubscriptionProviderRequest,
} from "../models/subscription-register-subscription-provider-request.js";
import {
  subscriptionUpdateServiceSettingsRequestSchema,
  type SubscriptionUpdateServiceSettingsRequest,
} from "../models/subscription-update-service-settings-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class SubscriptionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Deregister Subscription Provider
   *
   * @remarks
   * Remove a third-party subscription provider from the Bring Your Own License (BYOL) subscriptions
   * registered to your account.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionApi.DeregisterSubscriptionProviderError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deregisterSubscriptionProvider(
    request: SubscriptionApi.DeregisterSubscriptionProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SubscriptionApi.DeregisterSubscriptionProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/subscription/DeregisterSubscriptionProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => subscriptionDeregisterSubscriptionProviderRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SubscriptionApi.DeregisterSubscriptionProviderError,
      },
      options,
    );
  }

  /**
   * Get Registered Subscription Provider
   *
   * @remarks
   * Get details for a Bring Your Own License (BYOL) subscription that's registered to your account.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionApi.GetRegisteredSubscriptionProviderError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRegisteredSubscriptionProvider(
    request: SubscriptionApi.GetRegisteredSubscriptionProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    GetRegisteredSubscriptionProviderResponse,
    SubscriptionApi.GetRegisteredSubscriptionProviderError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/subscription/GetRegisteredSubscriptionProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => subscriptionGetRegisteredSubscriptionProviderRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getRegisteredSubscriptionProviderResponseSchema },
        errorFactory: SubscriptionApi.GetRegisteredSubscriptionProviderError,
      },
      options,
    );
  }

  /**
   * Get Service Settings
   *
   * @remarks
   * Lists the Linux subscriptions service settings for your account.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionApi.GetServiceSettings2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getServiceSettings2(
    options?: RequestOptions,
  ): ApiPromise<
    LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse,
    SubscriptionApi.GetServiceSettings2Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/subscription/GetServiceSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: licenseManagerLinuxSubscriptionsGetServiceSettingsResponseSchema },
        errorFactory: SubscriptionApi.GetServiceSettings2Error,
      },
      options,
    );
  }

  /**
   * List Linux Subscription Instances
   *
   * @remarks
   * Lists the running Amazon EC2 instances that were discovered with commercial Linux
   * subscriptions.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionApi.ListLinuxSubscriptionInstancesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLinuxSubscriptionInstances(
    request: SubscriptionApi.ListLinuxSubscriptionInstancesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListLinuxSubscriptionInstancesResponse, SubscriptionApi.ListLinuxSubscriptionInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/subscription/ListLinuxSubscriptionInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => subscriptionListLinuxSubscriptionInstancesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listLinuxSubscriptionInstancesResponseSchema },
        errorFactory: SubscriptionApi.ListLinuxSubscriptionInstancesError,
      },
      options,
    );
  }

  /**
   * List Linux Subscriptions
   *
   * @remarks
   * Lists the Linux subscriptions that have been discovered. If you have linked your organization,
   * the returned results will include data aggregated across your accounts in Organizations.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionApi.ListLinuxSubscriptionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLinuxSubscriptions(
    request: SubscriptionApi.ListLinuxSubscriptionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListLinuxSubscriptionsResponse, SubscriptionApi.ListLinuxSubscriptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/subscription/ListLinuxSubscriptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => subscriptionListLinuxSubscriptionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listLinuxSubscriptionsResponseSchema },
        errorFactory: SubscriptionApi.ListLinuxSubscriptionsError,
      },
      options,
    );
  }

  /**
   * List Registered Subscription Providers
   *
   * @remarks
   * List Bring Your Own License (BYOL) subscription registration resources for your account.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionApi.ListRegisteredSubscriptionProvidersError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRegisteredSubscriptionProviders(
    request: SubscriptionApi.ListRegisteredSubscriptionProvidersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListRegisteredSubscriptionProvidersResponse,
    SubscriptionApi.ListRegisteredSubscriptionProvidersError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/subscription/ListRegisteredSubscriptionProviders"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => subscriptionListRegisteredSubscriptionProvidersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listRegisteredSubscriptionProvidersResponseSchema },
        errorFactory: SubscriptionApi.ListRegisteredSubscriptionProvidersError,
      },
      options,
    );
  }

  /**
   * Register Subscription Provider
   *
   * @remarks
   * Register the supported third-party subscription provider for your Bring Your Own License (BYOL)
   * subscription.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionApi.RegisterSubscriptionProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerSubscriptionProvider(
    request: SubscriptionApi.RegisterSubscriptionProviderRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RegisterSubscriptionProviderResponse, SubscriptionApi.RegisterSubscriptionProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/subscription/RegisterSubscriptionProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => subscriptionRegisterSubscriptionProviderRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: registerSubscriptionProviderResponseSchema },
        errorFactory: SubscriptionApi.RegisterSubscriptionProviderError,
      },
      options,
    );
  }

  /**
   * Update Service Settings
   *
   * @remarks
   * Updates the service settings for Linux subscriptions.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionApi.UpdateServiceSettings2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateServiceSettings2(
    request: SubscriptionApi.UpdateServiceSettings2Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse,
    SubscriptionApi.UpdateServiceSettings2Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/subscription/UpdateServiceSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => subscriptionUpdateServiceSettingsRequestSchema)),
        },
      },
      {
        success: {
          kind: "json",
          schema: licenseManagerLinuxSubscriptionsUpdateServiceSettingsResponseSchema,
        },
        errorFactory: SubscriptionApi.UpdateServiceSettings2Error,
      },
      options,
    );
  }
}

export namespace SubscriptionApi {
  export type DeregisterSubscriptionProviderRequest = {
    body?: SubscriptionDeregisterSubscriptionProviderRequest;
  };

  export class DeregisterSubscriptionProviderError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<
          "licenseManagerLinuxSubscriptionsResourceNotFoundException",
          LicenseManagerLinuxSubscriptionsResourceNotFoundException
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterSubscriptionProviderError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "licenseManagerLinuxSubscriptionsResourceNotFoundException",
        decode: { kind: "json", schema: licenseManagerLinuxSubscriptionsResourceNotFoundExceptionSchema },
      },
    ];
  }

  export type GetRegisteredSubscriptionProviderRequest = {
    body?: SubscriptionGetRegisteredSubscriptionProviderRequest;
  };

  export class GetRegisteredSubscriptionProviderError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<
          "licenseManagerLinuxSubscriptionsResourceNotFoundException",
          LicenseManagerLinuxSubscriptionsResourceNotFoundException
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRegisteredSubscriptionProviderError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "licenseManagerLinuxSubscriptionsResourceNotFoundException",
        decode: { kind: "json", schema: licenseManagerLinuxSubscriptionsResourceNotFoundExceptionSchema },
      },
    ];
  }

  export class GetServiceSettings2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetServiceSettings2Error> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListLinuxSubscriptionInstancesRequest = {
    body?: SubscriptionListLinuxSubscriptionInstancesRequest;
  };

  export class ListLinuxSubscriptionInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLinuxSubscriptionInstancesError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListLinuxSubscriptionsRequest = {
    body?: SubscriptionListLinuxSubscriptionsRequest;
  };

  export class ListLinuxSubscriptionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLinuxSubscriptionsError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListRegisteredSubscriptionProvidersRequest = {
    body?: SubscriptionListRegisteredSubscriptionProvidersRequest;
  };

  export class ListRegisteredSubscriptionProvidersError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRegisteredSubscriptionProvidersError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type RegisterSubscriptionProviderRequest = {
    body?: SubscriptionRegisterSubscriptionProviderRequest;
  };

  export class RegisterSubscriptionProviderError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterSubscriptionProviderError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateServiceSettings2Request = {
    body?: SubscriptionUpdateServiceSettingsRequest;
  };

  export class UpdateServiceSettings2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateServiceSettings2Error> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
