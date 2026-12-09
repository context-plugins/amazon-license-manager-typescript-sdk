import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsLicenseManagerLicenseConfigurationsApiSchema,
  type XAmzTargetAwsLicenseManagerLicenseConfigurationsApi,
} from "../models/xamz-target-aws-license-manager-license-configurations-api.js";
import {
  xAmzTargetDeleteLicenseConfigurationSchema,
  type XAmzTargetDeleteLicenseConfiguration,
} from "../models/xamz-target-delete-license-configuration.js";
import {
  xAmzTargetGetLicenseConfigurationSchema,
  type XAmzTargetGetLicenseConfiguration,
} from "../models/xamz-target-get-license-configuration.js";
import {
  xAmzTargetListLicenseConfigurationsForOrganizationSchema,
  type XAmzTargetListLicenseConfigurationsForOrganization,
} from "../models/xamz-target-list-license-configurations-for-organization.js";
import {
  xAmzTargetListLicenseConfigurationsSchema,
  type XAmzTargetListLicenseConfigurations,
} from "../models/xamz-target-list-license-configurations.js";
import {
  xAmzTargetUpdateLicenseConfigurationSchema,
  type XAmzTargetUpdateLicenseConfiguration,
} from "../models/xamz-target-update-license-configuration.js";
import type { Servers } from "../servers.js";

export class LicenseConfigurations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create License Configuration
   *
   * @remarks
   * Creates a license configuration. A license configuration is an abstraction of a customer
   * license agreement that can be consumed and enforced by License Manager. Components include
   * specifications for the license type (licensing by instance, socket, CPU, or vCPU), allowed
   * tenancy (shared tenancy, Dedicated Instance, Dedicated Host, or all of these), license affinity
   * to host (how long a license must be associated with a host), and the number of licenses
   * purchased and used.
   *
   * @returns Success
   *
   * @throws {@link LicenseConfigurations.CreateLicenseConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLicenseConfiguration(
    request: LicenseConfigurations.CreateLicenseConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseConfigurations.CreateLicenseConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateLicenseConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsLicenseManagerLicenseConfigurationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseConfigurations.CreateLicenseConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete License Configuration
   *
   * @remarks
   * Deletes the specified license configuration. You cannot delete a license configuration that is
   * in use.
   *
   * @returns Success
   *
   * @throws {@link LicenseConfigurations.DeleteLicenseConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLicenseConfiguration(
    request: LicenseConfigurations.DeleteLicenseConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseConfigurations.DeleteLicenseConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteLicenseConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteLicenseConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseConfigurations.DeleteLicenseConfigurationError,
      },
      options,
    );
  }

  /**
   * Get License Configuration
   *
   * @remarks
   * Gets detailed information about the specified license configuration.
   *
   * @returns Success
   *
   * @throws {@link LicenseConfigurations.GetLicenseConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLicenseConfiguration(
    request: LicenseConfigurations.GetLicenseConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseConfigurations.GetLicenseConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLicenseConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetLicenseConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseConfigurations.GetLicenseConfigurationError,
      },
      options,
    );
  }

  /**
   * List License Configurations
   *
   * @remarks
   * Lists the license configurations for your account.
   *
   * @returns Success
   *
   * @throws {@link LicenseConfigurations.ListLicenseConfigurationsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLicenseConfigurations(
    request: LicenseConfigurations.ListLicenseConfigurationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseConfigurations.ListLicenseConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListLicenseConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListLicenseConfigurationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseConfigurations.ListLicenseConfigurationsError,
      },
      options,
    );
  }

  /**
   * List License Configurations For Organization
   *
   * @remarks
   * Lists license configurations for an organization.
   *
   * @returns Success
   *
   * @throws {@link LicenseConfigurations.ListLicenseConfigurationsForOrganizationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLicenseConfigurationsForOrganization(
    request: LicenseConfigurations.ListLicenseConfigurationsForOrganizationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseConfigurations.ListLicenseConfigurationsForOrganizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListLicenseConfigurationsForOrganization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListLicenseConfigurationsForOrganizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseConfigurations.ListLicenseConfigurationsForOrganizationError,
      },
      options,
    );
  }

  /**
   * Update License Configuration
   *
   * @remarks
   * Modifies the attributes of an existing license configuration.
   *
   * @returns Success
   *
   * @throws {@link LicenseConfigurations.UpdateLicenseConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLicenseConfiguration(
    request: LicenseConfigurations.UpdateLicenseConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LicenseConfigurations.UpdateLicenseConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateLicenseConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateLicenseConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LicenseConfigurations.UpdateLicenseConfigurationError,
      },
      options,
    );
  }
}

export namespace LicenseConfigurations {
  export type CreateLicenseConfigurationRequestParams = {
    xAmzTarget: XAmzTargetAwsLicenseManagerLicenseConfigurationsApi;
  };

  export class CreateLicenseConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLicenseConfigurationError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLicenseConfigurationRequestParams = {
    xAmzTarget: XAmzTargetDeleteLicenseConfiguration;
  };

  export class DeleteLicenseConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLicenseConfigurationError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetLicenseConfigurationRequestParams = {
    xAmzTarget: XAmzTargetGetLicenseConfiguration;
  };

  export class GetLicenseConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLicenseConfigurationError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListLicenseConfigurationsRequestParams = {
    xAmzTarget: XAmzTargetListLicenseConfigurations;
  };

  export class ListLicenseConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLicenseConfigurationsError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListLicenseConfigurationsForOrganizationRequestParams = {
    xAmzTarget: XAmzTargetListLicenseConfigurationsForOrganization;
  };

  export class ListLicenseConfigurationsForOrganizationError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLicenseConfigurationsForOrganizationError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateLicenseConfigurationRequestParams = {
    xAmzTarget: XAmzTargetUpdateLicenseConfiguration;
  };

  export class UpdateLicenseConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLicenseConfigurationError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
