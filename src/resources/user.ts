import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  associateUserResponseSchema,
  type AssociateUserResponse,
} from "../models/associate-user-response.js";
import {
  disassociateUserResponseSchema,
  type DisassociateUserResponse,
} from "../models/disassociate-user-response.js";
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
  listProductSubscriptionsResponseSchema,
  type ListProductSubscriptionsResponse,
} from "../models/list-product-subscriptions-response.js";
import {
  listUserAssociationsResponseSchema,
  type ListUserAssociationsResponse,
} from "../models/list-user-associations-response.js";
import {
  startProductSubscriptionResponseSchema,
  type StartProductSubscriptionResponse,
} from "../models/start-product-subscription-response.js";
import {
  stopProductSubscriptionResponseSchema,
  type StopProductSubscriptionResponse,
} from "../models/stop-product-subscription-response.js";
import {
  userAssociateUserRequestSchema,
  type UserAssociateUserRequest,
} from "../models/user-associate-user-request.js";
import {
  userDisassociateUserRequestSchema,
  type UserDisassociateUserRequest,
} from "../models/user-disassociate-user-request.js";
import {
  userListProductSubscriptionsRequestSchema,
  type UserListProductSubscriptionsRequest,
} from "../models/user-list-product-subscriptions-request.js";
import {
  userListUserAssociationsRequestSchema,
  type UserListUserAssociationsRequest,
} from "../models/user-list-user-associations-request.js";
import {
  userStartProductSubscriptionRequestSchema,
  type UserStartProductSubscriptionRequest,
} from "../models/user-start-product-subscription-request.js";
import {
  userStopProductSubscriptionRequestSchema,
  type UserStopProductSubscriptionRequest,
} from "../models/user-stop-product-subscription-request.js";
import type { Servers } from "../servers.js";

export class User {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate User
   *
   * @remarks
   * Associates the user to an EC2 instance to utilize user-based subscriptions. Your estimated bill
   * for charges on the number of users and related costs will take 48 hours to appear for billing
   * periods that haven't closed (marked as Pending billing status) in Amazon Web Services Billing.
   * For more information, see Viewing your monthly charges in the Amazon Web Services Billing User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link User.AssociateUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateUser(
    request: User.AssociateUserRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AssociateUserResponse, User.AssociateUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsLicenseManagerIdentityProviderApi("/user/AssociateUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => userAssociateUserRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateUserResponseSchema },
        errorFactory: User.AssociateUserError,
      },
      options,
    );
  }

  /**
   * Disassociate User
   *
   * @remarks
   * Disassociates the user from an EC2 instance providing user-based subscriptions.
   *
   * @returns Success
   *
   * @throws {@link User.DisassociateUserError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateUser(
    request: User.DisassociateUserRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DisassociateUserResponse, User.DisassociateUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsLicenseManagerIdentityProviderApi("/user/DisassociateUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => userDisassociateUserRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: disassociateUserResponseSchema },
        errorFactory: User.DisassociateUserError,
      },
      options,
    );
  }

  /**
   * List Product Subscriptions
   *
   * @remarks
   * Lists the user-based subscription products available from an identity provider.
   *
   * @returns Success
   *
   * @throws {@link User.ListProductSubscriptionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProductSubscriptions(
    request: User.ListProductSubscriptionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListProductSubscriptionsResponse, User.ListProductSubscriptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsLicenseManagerIdentityProviderApi(
          "/user/ListProductSubscriptions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => userListProductSubscriptionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listProductSubscriptionsResponseSchema },
        errorFactory: User.ListProductSubscriptionsError,
      },
      options,
    );
  }

  /**
   * List User Associations
   *
   * @remarks
   * Lists user associations for an identity provider.
   *
   * @returns Success
   *
   * @throws {@link User.ListUserAssociationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listUserAssociations(
    request: User.ListUserAssociationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListUserAssociationsResponse, User.ListUserAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsLicenseManagerIdentityProviderApi("/user/ListUserAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => userListUserAssociationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listUserAssociationsResponseSchema },
        errorFactory: User.ListUserAssociationsError,
      },
      options,
    );
  }

  /**
   * Start Product Subscription
   *
   * @remarks
   * Starts a product subscription for a user with the specified identity provider. Your estimated
   * bill for charges on the number of users and related costs will take 48 hours to appear for
   * billing periods that haven't closed (marked as Pending billing status) in Amazon Web Services
   * Billing. For more information, see Viewing your monthly charges in the Amazon Web Services
   * Billing User Guide.
   *
   * @returns Success
   *
   * @throws {@link User.StartProductSubscriptionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startProductSubscription(
    request: User.StartProductSubscriptionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartProductSubscriptionResponse, User.StartProductSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsLicenseManagerIdentityProviderApi(
          "/user/StartProductSubscription",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => userStartProductSubscriptionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startProductSubscriptionResponseSchema },
        errorFactory: User.StartProductSubscriptionError,
      },
      options,
    );
  }

  /**
   * Stop Product Subscription
   *
   * @remarks
   * Stops a product subscription for a user with the specified identity provider.
   *
   * @returns Success
   *
   * @throws {@link User.StopProductSubscriptionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopProductSubscription(
    request: User.StopProductSubscriptionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StopProductSubscriptionResponse, User.StopProductSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsLicenseManagerIdentityProviderApi(
          "/user/StopProductSubscription",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => userStopProductSubscriptionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: stopProductSubscriptionResponseSchema },
        errorFactory: User.StopProductSubscriptionError,
      },
      options,
    );
  }
}

export namespace User {
  export type AssociateUserRequest = {
    body?: UserAssociateUserRequest;
  };

  export class AssociateUserError extends ApiError {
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

    static readonly errors: ErrorDecoders<AssociateUserError> = [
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

  export type DisassociateUserRequest = {
    body?: UserDisassociateUserRequest;
  };

  export class DisassociateUserError extends ApiError {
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

    static readonly errors: ErrorDecoders<DisassociateUserError> = [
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

  export type ListProductSubscriptionsRequest = {
    body?: UserListProductSubscriptionsRequest;
  };

  export class ListProductSubscriptionsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListProductSubscriptionsError> = [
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

  export type ListUserAssociationsRequest = {
    body?: UserListUserAssociationsRequest;
  };

  export class ListUserAssociationsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListUserAssociationsError> = [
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

  export type StartProductSubscriptionRequest = {
    body?: UserStartProductSubscriptionRequest;
  };

  export class StartProductSubscriptionError extends ApiError {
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

    static readonly errors: ErrorDecoders<StartProductSubscriptionError> = [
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

  export type StopProductSubscriptionRequest = {
    body?: UserStopProductSubscriptionRequest;
  };

  export class StopProductSubscriptionError extends ApiError {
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

    static readonly errors: ErrorDecoders<StopProductSubscriptionError> = [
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
}
