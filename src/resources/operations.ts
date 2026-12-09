import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  instanceListInstancesRequestSchema,
  type InstanceListInstancesRequest,
} from "../models/instance-list-instances-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  licenseManagerLinuxSubscriptionsGetServiceSettingsResponseSchema,
  type LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse,
} from "../models/license-manager-linux-subscriptions-get-service-settings-response.js";
import {
  licenseManagerLinuxSubscriptionsListTagsForResourceResponseSchema,
  type LicenseManagerLinuxSubscriptionsListTagsForResourceResponse,
} from "../models/license-manager-linux-subscriptions-list-tags-for-resource-response.js";
import {
  licenseManagerLinuxSubscriptionsResourceNotFoundExceptionSchema,
  type LicenseManagerLinuxSubscriptionsResourceNotFoundException,
} from "../models/license-manager-linux-subscriptions-resource-not-found-exception.js";
import {
  licenseManagerLinuxSubscriptionsUpdateServiceSettingsResponseSchema,
  type LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse,
} from "../models/license-manager-linux-subscriptions-update-service-settings-response.js";
import {
  licenseManagerUserSubscriptionsAccessDeniedExceptionSchema,
  type LicenseManagerUserSubscriptionsAccessDeniedException,
} from "../models/license-manager-user-subscriptions-access-denied-exception.js";
import {
  licenseManagerUserSubscriptionsConflictExceptionSchema,
  type LicenseManagerUserSubscriptionsConflictException,
} from "../models/license-manager-user-subscriptions-conflict-exception.js";
import {
  licenseManagerUserSubscriptionsListTagsForResourceResponseSchema,
  type LicenseManagerUserSubscriptionsListTagsForResourceResponse,
} from "../models/license-manager-user-subscriptions-list-tags-for-resource-response.js";
import {
  licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema,
  type LicenseManagerUserSubscriptionsResourceNotFoundException,
} from "../models/license-manager-user-subscriptions-resource-not-found-exception.js";
import {
  licenseManagerUserSubscriptionsValidationExceptionSchema,
  type LicenseManagerUserSubscriptionsValidationException,
} from "../models/license-manager-user-subscriptions-validation-exception.js";
import {
  listInstancesResponseSchema,
  type ListInstancesResponse,
} from "../models/list-instances-response.js";
import {
  subscriptionUpdateServiceSettingsRequestSchema,
  type SubscriptionUpdateServiceSettingsRequest,
} from "../models/subscription-update-service-settings-request.js";
import {
  tagsRequestTagResourceSchema,
  type TagsRequestTagResource,
} from "../models/tags-request-tag-resource.js";
import { tagsRequestSchema, type TagsRequest } from "../models/tags-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  xAmzTargetAwsLicenseManagerOperationsApiSchema,
  type XAmzTargetAwsLicenseManagerOperationsApi,
} from "../models/xamz-target-aws-license-manager-operations-api.js";
import {
  xAmzTargetCheckoutBorrowLicenseSchema,
  type XAmzTargetCheckoutBorrowLicense,
} from "../models/xamz-target-checkout-borrow-license.js";
import {
  xAmzTargetCheckoutLicenseSchema,
  type XAmzTargetCheckoutLicense,
} from "../models/xamz-target-checkout-license.js";
import {
  xAmzTargetCreateGrantVersionSchema,
  type XAmzTargetCreateGrantVersion,
} from "../models/xamz-target-create-grant-version.js";
import {
  xAmzTargetCreateLicenseVersionSchema,
  type XAmzTargetCreateLicenseVersion,
} from "../models/xamz-target-create-license-version.js";
import {
  xAmzTargetExtendLicenseConsumptionSchema,
  type XAmzTargetExtendLicenseConsumption,
} from "../models/xamz-target-extend-license-consumption.js";
import {
  xAmzTargetGetAccessTokenSchema,
  type XAmzTargetGetAccessToken,
} from "../models/xamz-target-get-access-token.js";
import {
  xAmzTargetGetLicenseUsageSchema,
  type XAmzTargetGetLicenseUsage,
} from "../models/xamz-target-get-license-usage.js";
import {
  xAmzTargetGetServiceSettingsSchema,
  type XAmzTargetGetServiceSettings,
} from "../models/xamz-target-get-service-settings.js";
import {
  xAmzTargetListAssetsForLicenseAssetGroupSchema,
  type XAmzTargetListAssetsForLicenseAssetGroup,
} from "../models/xamz-target-list-assets-for-license-asset-group.js";
import {
  xAmzTargetListAssociationsForLicenseConfigurationSchema,
  type XAmzTargetListAssociationsForLicenseConfiguration,
} from "../models/xamz-target-list-associations-for-license-configuration.js";
import {
  xAmzTargetListDistributedGrantsSchema,
  type XAmzTargetListDistributedGrants,
} from "../models/xamz-target-list-distributed-grants.js";
import {
  xAmzTargetListFailuresForLicenseConfigurationOperationsSchema,
  type XAmzTargetListFailuresForLicenseConfigurationOperations,
} from "../models/xamz-target-list-failures-for-license-configuration-operations.js";
import {
  xAmzTargetListLicenseSpecificationsForResourceSchema,
  type XAmzTargetListLicenseSpecificationsForResource,
} from "../models/xamz-target-list-license-specifications-for-resource.js";
import {
  xAmzTargetListLicenseVersionsSchema,
  type XAmzTargetListLicenseVersions,
} from "../models/xamz-target-list-license-versions.js";
import {
  xAmzTargetListReceivedGrantsForOrganizationSchema,
  type XAmzTargetListReceivedGrantsForOrganization,
} from "../models/xamz-target-list-received-grants-for-organization.js";
import {
  xAmzTargetListReceivedGrantsSchema,
  type XAmzTargetListReceivedGrants,
} from "../models/xamz-target-list-received-grants.js";
import {
  xAmzTargetListReceivedLicensesForOrganizationSchema,
  type XAmzTargetListReceivedLicensesForOrganization,
} from "../models/xamz-target-list-received-licenses-for-organization.js";
import {
  xAmzTargetListReceivedLicensesSchema,
  type XAmzTargetListReceivedLicenses,
} from "../models/xamz-target-list-received-licenses.js";
import {
  xAmzTargetListResourceInventorySchema,
  type XAmzTargetListResourceInventory,
} from "../models/xamz-target-list-resource-inventory.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetListUsageForLicenseConfigurationSchema,
  type XAmzTargetListUsageForLicenseConfiguration,
} from "../models/xamz-target-list-usage-for-license-configuration.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateLicenseSpecificationsForResourceSchema,
  type XAmzTargetUpdateLicenseSpecificationsForResource,
} from "../models/xamz-target-update-license-specifications-for-resource.js";
import {
  xAmzTargetUpdateServiceSettingsSchema,
  type XAmzTargetUpdateServiceSettings,
} from "../models/xamz-target-update-service-settings.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Check In License
   *
   * @remarks
   * Checks in the specified license. Check in a license when it is no longer in use.
   *
   * @returns Success
   *
   * @throws {@link Operations.CheckInLicenseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  checkInLicense(
    request: Operations.CheckInLicenseRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CheckInLicenseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CheckInLicense"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsLicenseManagerOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CheckInLicenseError,
      },
      options,
    );
  }

  /**
   * Checkout Borrow License
   *
   * @remarks
   * Checks out the specified license for offline use.
   *
   * @returns Success
   *
   * @throws {@link Operations.CheckoutBorrowLicenseError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  checkoutBorrowLicense(
    request: Operations.CheckoutBorrowLicenseRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CheckoutBorrowLicenseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CheckoutBorrowLicense"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCheckoutBorrowLicenseSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CheckoutBorrowLicenseError,
      },
      options,
    );
  }

  /**
   * Checkout License
   *
   * @remarks
   * Checks out the specified license. If the account that created the license is the same that is
   * performing the check out, you must specify the account as the beneficiary.
   *
   * @returns Success
   *
   * @throws {@link Operations.CheckoutLicenseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  checkoutLicense(
    request: Operations.CheckoutLicenseRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CheckoutLicenseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CheckoutLicense"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCheckoutLicenseSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CheckoutLicenseError,
      },
      options,
    );
  }

  /**
   * Create Grant Version
   *
   * @remarks
   * Creates a new version of the specified grant. For more information, see Granted licenses in
   * License Manager in the License Manager User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateGrantVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createGrantVersion(
    request: Operations.CreateGrantVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreateGrantVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateGrantVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateGrantVersionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreateGrantVersionError,
      },
      options,
    );
  }

  /**
   * Create License Version
   *
   * @remarks
   * Creates a new version of the specified license.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateLicenseVersionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLicenseVersion(
    request: Operations.CreateLicenseVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreateLicenseVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateLicenseVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateLicenseVersionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreateLicenseVersionError,
      },
      options,
    );
  }

  /**
   * Extend License Consumption
   *
   * @remarks
   * Extends the expiration date for license consumption.
   *
   * @returns Success
   *
   * @throws {@link Operations.ExtendLicenseConsumptionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  extendLicenseConsumption(
    request: Operations.ExtendLicenseConsumptionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ExtendLicenseConsumptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ExtendLicenseConsumption"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetExtendLicenseConsumptionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ExtendLicenseConsumptionError,
      },
      options,
    );
  }

  /**
   * Get Access Token
   *
   * @remarks
   * Gets a temporary access token to use with AssumeRoleWithWebIdentity. Access tokens are valid
   * for one hour.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAccessTokenError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAccessToken(
    request: Operations.GetAccessTokenRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetAccessTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAccessToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAccessTokenSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetAccessTokenError,
      },
      options,
    );
  }

  /**
   * Get License Usage
   *
   * @remarks
   * Gets detailed information about the usage of the specified license.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetLicenseUsageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLicenseUsage(
    request: Operations.GetLicenseUsageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetLicenseUsageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLicenseUsage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetLicenseUsageSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetLicenseUsageError,
      },
      options,
    );
  }

  /**
   * Get Service Settings
   *
   * @remarks
   * Gets the License Manager settings for the current Region.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetServiceSettingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getServiceSettings(
    request: Operations.GetServiceSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetServiceSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetServiceSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetServiceSettingsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetServiceSettingsError,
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
   * @throws {@link Operations.GetServiceSettingsAwsLicenseManagerOperationsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getServiceSettingsAwsLicenseManagerOperationsApi(
    options?: RequestOptions,
  ): ApiPromise<
    LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse,
    Operations.GetServiceSettingsAwsLicenseManagerOperationsApiError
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
        errorFactory: Operations.GetServiceSettingsAwsLicenseManagerOperationsApiError,
      },
      options,
    );
  }

  /**
   * List Assets For License Asset Group
   *
   * @remarks
   * Lists assets for a license asset group.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAssetsForLicenseAssetGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssetsForLicenseAssetGroup(
    request: Operations.ListAssetsForLicenseAssetGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAssetsForLicenseAssetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAssetsForLicenseAssetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAssetsForLicenseAssetGroupSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAssetsForLicenseAssetGroupError,
      },
      options,
    );
  }

  /**
   * List Associations For License Configuration
   *
   * @remarks
   * Lists the resource associations for the specified license configuration. Resource associations
   * need not consume licenses from a license configuration. For example, an AMI or a stopped
   * instance might not consume a license (depending on the license rules).
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAssociationsForLicenseConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssociationsForLicenseConfiguration(
    request: Operations.ListAssociationsForLicenseConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAssociationsForLicenseConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAssociationsForLicenseConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAssociationsForLicenseConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAssociationsForLicenseConfigurationError,
      },
      options,
    );
  }

  /**
   * List Distributed Grants
   *
   * @remarks
   * Lists the grants distributed for the specified license.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListDistributedGrantsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDistributedGrants(
    request: Operations.ListDistributedGrantsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListDistributedGrantsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDistributedGrants"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDistributedGrantsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListDistributedGrantsError,
      },
      options,
    );
  }

  /**
   * List Failures For License Configuration Operations
   *
   * @remarks
   * Lists the license configuration operations that failed.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListFailuresForLicenseConfigurationOperationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFailuresForLicenseConfigurationOperations(
    request: Operations.ListFailuresForLicenseConfigurationOperationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListFailuresForLicenseConfigurationOperationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListFailuresForLicenseConfigurationOperations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListFailuresForLicenseConfigurationOperationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListFailuresForLicenseConfigurationOperationsError,
      },
      options,
    );
  }

  /**
   * List Instances
   *
   * @remarks
   * Lists the EC2 instances providing user-based subscriptions.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListInstancesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInstances(
    request: Operations.ListInstancesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListInstancesResponse, Operations.ListInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsLicenseManagerIdentityProviderApi("/instance/ListInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => instanceListInstancesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listInstancesResponseSchema },
        errorFactory: Operations.ListInstancesError,
      },
      options,
    );
  }

  /**
   * List License Specifications For Resource
   *
   * @remarks
   * Describes the license configurations for the specified resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListLicenseSpecificationsForResourceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLicenseSpecificationsForResource(
    request: Operations.ListLicenseSpecificationsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListLicenseSpecificationsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListLicenseSpecificationsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListLicenseSpecificationsForResourceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListLicenseSpecificationsForResourceError,
      },
      options,
    );
  }

  /**
   * List License Versions
   *
   * @remarks
   * Lists all versions of the specified license.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListLicenseVersionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLicenseVersions(
    request: Operations.ListLicenseVersionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListLicenseVersionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListLicenseVersions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListLicenseVersionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListLicenseVersionsError,
      },
      options,
    );
  }

  /**
   * List Received Grants
   *
   * @remarks
   * Lists grants that are received. Received grants are grants created while specifying the
   * recipient as this Amazon Web Services account, your organization, or an organizational unit
   * (OU) to which this member account belongs.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListReceivedGrantsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listReceivedGrants(
    request: Operations.ListReceivedGrantsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListReceivedGrantsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListReceivedGrants"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListReceivedGrantsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListReceivedGrantsError,
      },
      options,
    );
  }

  /**
   * List Received Grants For Organization
   *
   * @remarks
   * Lists the grants received for all accounts in the organization.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListReceivedGrantsForOrganizationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listReceivedGrantsForOrganization(
    request: Operations.ListReceivedGrantsForOrganizationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListReceivedGrantsForOrganizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListReceivedGrantsForOrganization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListReceivedGrantsForOrganizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListReceivedGrantsForOrganizationError,
      },
      options,
    );
  }

  /**
   * List Received Licenses
   *
   * @remarks
   * Lists received licenses.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListReceivedLicensesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listReceivedLicenses(
    request: Operations.ListReceivedLicensesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListReceivedLicensesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListReceivedLicenses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListReceivedLicensesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListReceivedLicensesError,
      },
      options,
    );
  }

  /**
   * List Received Licenses For Organization
   *
   * @remarks
   * Lists the licenses received for all accounts in the organization.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListReceivedLicensesForOrganizationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listReceivedLicensesForOrganization(
    request: Operations.ListReceivedLicensesForOrganizationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListReceivedLicensesForOrganizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListReceivedLicensesForOrganization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListReceivedLicensesForOrganizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListReceivedLicensesForOrganizationError,
      },
      options,
    );
  }

  /**
   * List Resource Inventory
   *
   * @remarks
   * Lists resources managed using Systems Manager inventory.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListResourceInventoryError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listResourceInventory(
    request: Operations.ListResourceInventoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListResourceInventoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListResourceInventory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListResourceInventorySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListResourceInventoryError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists the tags for the specified resource. For more information about tagging support in
   * License Manager, see the TagResource operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: Operations.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Returns the list of tags for the specified resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTagsForResource1Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource1(
    request: Operations.ListTagsForResource1Request,
    options?: RequestOptions,
  ): ApiPromise<
    LicenseManagerUserSubscriptionsListTagsForResourceResponse,
    Operations.ListTagsForResource1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAwsLicenseManagerIdentityProviderApi("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: licenseManagerUserSubscriptionsListTagsForResourceResponseSchema },
        errorFactory: Operations.ListTagsForResource1Error,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * List the metadata tags that are assigned to the specified Amazon Web Services resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTagsForResourceAwsLicenseManagerOperationsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResourceAwsLicenseManagerOperationsApi(
    request: Operations.ListTagsForResourceAwsLicenseManagerOperationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    LicenseManagerLinuxSubscriptionsListTagsForResourceResponse,
    Operations.ListTagsForResourceAwsLicenseManagerOperationsApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: licenseManagerLinuxSubscriptionsListTagsForResourceResponseSchema },
        errorFactory: Operations.ListTagsForResourceAwsLicenseManagerOperationsApiError,
      },
      options,
    );
  }

  /**
   * List Usage For License Configuration
   *
   * @remarks
   * Lists all license usage records for a license configuration, displaying license consumption
   * details by resource at a selected point in time. Use this action to audit the current license
   * consumption for any license inventory and configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListUsageForLicenseConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listUsageForLicenseConfiguration(
    request: Operations.ListUsageForLicenseConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListUsageForLicenseConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListUsageForLicenseConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListUsageForLicenseConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListUsageForLicenseConfigurationError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds the specified tags to the specified resource. The following resources support tagging in
   * License Manager: Licenses Grants License configurations Report generators
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: Operations.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TagResourceError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds tags to a resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResource1Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource1(
    request: Operations.TagResource1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.TagResource1Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAwsLicenseManagerIdentityProviderApi("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => tagsRequestTagResourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.TagResource1Error,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Add metadata tags to the specified Amazon Web Services resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceAwsLicenseManagerOperationsApiError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResourceAwsLicenseManagerOperationsApi(
    request: Operations.TagResourceAwsLicenseManagerOperationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.TagResourceAwsLicenseManagerOperationsApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => tagsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.TagResourceAwsLicenseManagerOperationsApiError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes the specified tags from the specified resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes tags from a resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResource1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource1(
    request: Operations.UntagResource1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UntagResource1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAwsLicenseManagerIdentityProviderApi("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [{ name: "tagKeys", value: request.tagKeys, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UntagResource1Error,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Remove one or more metadata tag from the specified Amazon Web Services resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceAwsLicenseManagerOperationsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResourceAwsLicenseManagerOperationsApi(
    request: Operations.UntagResourceAwsLicenseManagerOperationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UntagResourceAwsLicenseManagerOperationsApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [{ name: "tagKeys", value: request.tagKeys, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UntagResourceAwsLicenseManagerOperationsApiError,
      },
      options,
    );
  }

  /**
   * Update License Specifications For Resource
   *
   * @remarks
   * Adds or removes the specified license configurations for the specified Amazon Web Services
   * resource. You can update the license specifications of AMIs, instances, and hosts. You cannot
   * update the license specifications for launch templates and CloudFormation templates, as they
   * send license configurations to the operation that creates the resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateLicenseSpecificationsForResourceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLicenseSpecificationsForResource(
    request: Operations.UpdateLicenseSpecificationsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateLicenseSpecificationsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateLicenseSpecificationsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateLicenseSpecificationsForResourceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateLicenseSpecificationsForResourceError,
      },
      options,
    );
  }

  /**
   * Update Service Settings
   *
   * @remarks
   * Updates License Manager settings for the current Region.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateServiceSettingsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateServiceSettings(
    request: Operations.UpdateServiceSettingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateServiceSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateServiceSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateServiceSettingsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateServiceSettingsError,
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
   * @throws {@link Operations.UpdateServiceSettingsAwsLicenseManagerOperationsApiError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLicenseManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateServiceSettingsAwsLicenseManagerOperationsApi(
    request: Operations.UpdateServiceSettingsAwsLicenseManagerOperationsApiRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse,
    Operations.UpdateServiceSettingsAwsLicenseManagerOperationsApiError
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
        errorFactory: Operations.UpdateServiceSettingsAwsLicenseManagerOperationsApiError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type CheckInLicenseRequestParams = {
    xAmzTarget: XAmzTargetAwsLicenseManagerOperationsApi;
  };

  export class CheckInLicenseError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CheckInLicenseError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CheckoutBorrowLicenseRequestParams = {
    xAmzTarget: XAmzTargetCheckoutBorrowLicense;
  };

  export class CheckoutBorrowLicenseError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error308", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CheckoutBorrowLicenseError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 308, kind: "error308", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CheckoutLicenseRequestParams = {
    xAmzTarget: XAmzTargetCheckoutLicense;
  };

  export class CheckoutLicenseError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error308", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CheckoutLicenseError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 308, kind: "error308", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateGrantVersionRequestParams = {
    xAmzTarget: XAmzTargetCreateGrantVersion;
  };

  export class CreateGrantVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGrantVersionError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateLicenseVersionRequestParams = {
    xAmzTarget: XAmzTargetCreateLicenseVersion;
  };

  export class CreateLicenseVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error429", undefined>
      | Declared<"error308", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLicenseVersionError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 308, kind: "error308", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ExtendLicenseConsumptionRequestParams = {
    xAmzTarget: XAmzTargetExtendLicenseConsumption;
  };

  export class ExtendLicenseConsumptionError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExtendLicenseConsumptionError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetAccessTokenRequestParams = {
    xAmzTarget: XAmzTargetGetAccessToken;
  };

  export class GetAccessTokenError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessTokenError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetLicenseUsageRequestParams = {
    xAmzTarget: XAmzTargetGetLicenseUsage;
  };

  export class GetLicenseUsageError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLicenseUsageError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetServiceSettingsRequest = {
    xAmzTarget: XAmzTargetGetServiceSettings;
  };

  export class GetServiceSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetServiceSettingsError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class GetServiceSettingsAwsLicenseManagerOperationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetServiceSettingsAwsLicenseManagerOperationsApiError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListAssetsForLicenseAssetGroupRequestParams = {
    xAmzTarget: XAmzTargetListAssetsForLicenseAssetGroup;
  };

  export class ListAssetsForLicenseAssetGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssetsForLicenseAssetGroupError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListAssociationsForLicenseConfigurationRequestParams = {
    xAmzTarget: XAmzTargetListAssociationsForLicenseConfiguration;
  };

  export class ListAssociationsForLicenseConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssociationsForLicenseConfigurationError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListDistributedGrantsRequestParams = {
    xAmzTarget: XAmzTargetListDistributedGrants;
  };

  export class ListDistributedGrantsError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDistributedGrantsError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListFailuresForLicenseConfigurationOperationsRequestParams = {
    xAmzTarget: XAmzTargetListFailuresForLicenseConfigurationOperations;
  };

  export class ListFailuresForLicenseConfigurationOperationsError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFailuresForLicenseConfigurationOperationsError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListInstancesRequest = {
    body?: InstanceListInstancesRequest;
  };

  export class ListInstancesError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListInstancesError> = [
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

  export type ListLicenseSpecificationsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListLicenseSpecificationsForResource;
  };

  export class ListLicenseSpecificationsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLicenseSpecificationsForResourceError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListLicenseVersionsRequestParams = {
    xAmzTarget: XAmzTargetListLicenseVersions;
  };

  export class ListLicenseVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLicenseVersionsError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListReceivedGrantsRequestParams = {
    xAmzTarget: XAmzTargetListReceivedGrants;
  };

  export class ListReceivedGrantsError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListReceivedGrantsError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListReceivedGrantsForOrganizationRequestParams = {
    xAmzTarget: XAmzTargetListReceivedGrantsForOrganization;
  };

  export class ListReceivedGrantsForOrganizationError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListReceivedGrantsForOrganizationError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListReceivedLicensesRequestParams = {
    xAmzTarget: XAmzTargetListReceivedLicenses;
  };

  export class ListReceivedLicensesError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListReceivedLicensesError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListReceivedLicensesForOrganizationRequestParams = {
    xAmzTarget: XAmzTargetListReceivedLicensesForOrganization;
  };

  export class ListReceivedLicensesForOrganizationError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListReceivedLicensesForOrganizationError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListResourceInventoryRequestParams = {
    xAmzTarget: XAmzTargetListResourceInventory;
  };

  export class ListResourceInventoryError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error424", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListResourceInventoryError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 424, kind: "error424", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResource1Request = {
    /** The Amazon Resource Name (ARN) of the resource whose tags you want to retrieve. */
    resourceArn: string;
  };

  export class ListTagsForResource1Error extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<
          "licenseManagerUserSubscriptionsResourceNotFoundException",
          LicenseManagerUserSubscriptionsResourceNotFoundException
        >
      | Declared<
          "licenseManagerUserSubscriptionsValidationException",
          LicenseManagerUserSubscriptionsValidationException
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResource1Error> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "licenseManagerUserSubscriptionsResourceNotFoundException",
        decode: { kind: "json", schema: licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "licenseManagerUserSubscriptionsValidationException",
        decode: { kind: "json", schema: licenseManagerUserSubscriptionsValidationExceptionSchema },
      },
    ];
  }

  export type ListTagsForResourceAwsLicenseManagerOperationsApiRequest = {
    /** The Amazon Resource Name (ARN) of the resource for which to list metadata tags. */
    resourceArn: string;
  };

  export class ListTagsForResourceAwsLicenseManagerOperationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<
          "licenseManagerLinuxSubscriptionsResourceNotFoundException",
          LicenseManagerLinuxSubscriptionsResourceNotFoundException
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceAwsLicenseManagerOperationsApiError> = [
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

  export type ListUsageForLicenseConfigurationRequestParams = {
    xAmzTarget: XAmzTargetListUsageForLicenseConfiguration;
  };

  export class ListUsageForLicenseConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListUsageForLicenseConfigurationError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagResource1Request = {
    /** The Amazon Resource Name (ARN) of the resource that you want to tag. */
    resourceArn: string;
    body?: TagsRequestTagResource;
  };

  export class TagResource1Error extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<
          "licenseManagerUserSubscriptionsResourceNotFoundException",
          LicenseManagerUserSubscriptionsResourceNotFoundException
        >
      | Declared<
          "licenseManagerUserSubscriptionsValidationException",
          LicenseManagerUserSubscriptionsValidationException
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResource1Error> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "licenseManagerUserSubscriptionsResourceNotFoundException",
        decode: { kind: "json", schema: licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "licenseManagerUserSubscriptionsValidationException",
        decode: { kind: "json", schema: licenseManagerUserSubscriptionsValidationExceptionSchema },
      },
    ];
  }

  export type TagResourceAwsLicenseManagerOperationsApiRequest = {
    /**
     * The Amazon Resource Name (ARN) of the Amazon Web Services resource to which to add the
     * specified metadata tags.
     */
    resourceArn: string;
    body?: TagsRequest;
  };

  export class TagResourceAwsLicenseManagerOperationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<
          "licenseManagerLinuxSubscriptionsResourceNotFoundException",
          LicenseManagerLinuxSubscriptionsResourceNotFoundException
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceAwsLicenseManagerOperationsApiError> = [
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

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UntagResource1Request = {
    /** The Amazon Resource Name (ARN) of the resource that you want to remove tags from. */
    resourceArn: string;
    /** The tag keys to remove from the resource. */
    tagKeys: string[];
  };

  export class UntagResource1Error extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<
          "licenseManagerUserSubscriptionsResourceNotFoundException",
          LicenseManagerUserSubscriptionsResourceNotFoundException
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResource1Error> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "licenseManagerUserSubscriptionsResourceNotFoundException",
        decode: { kind: "json", schema: licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema },
      },
    ];
  }

  export type UntagResourceAwsLicenseManagerOperationsApiRequest = {
    /**
     * The Amazon Resource Name (ARN) of the Amazon Web Services resource to remove the metadata
     * tags from.
     */
    resourceArn: string;
    /** A list of metadata tag keys to remove from the requested resource. */
    tagKeys: string[];
  };

  export class UntagResourceAwsLicenseManagerOperationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<
          "licenseManagerLinuxSubscriptionsResourceNotFoundException",
          LicenseManagerLinuxSubscriptionsResourceNotFoundException
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceAwsLicenseManagerOperationsApiError> = [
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

  export type UpdateLicenseSpecificationsForResourceRequestParams = {
    xAmzTarget: XAmzTargetUpdateLicenseSpecificationsForResource;
  };

  export class UpdateLicenseSpecificationsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error412", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLicenseSpecificationsForResourceError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 412, kind: "error412", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateServiceSettingsRequestParams = {
    xAmzTarget: XAmzTargetUpdateServiceSettings;
  };

  export class UpdateServiceSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateServiceSettingsError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateServiceSettingsAwsLicenseManagerOperationsApiRequest = {
    body?: SubscriptionUpdateServiceSettingsRequest;
  };

  export class UpdateServiceSettingsAwsLicenseManagerOperationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateServiceSettingsAwsLicenseManagerOperationsApiError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 400, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
