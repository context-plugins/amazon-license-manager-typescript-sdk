<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 35 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-license-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### checkInLicense

- **Signature**: `checkInLicense(request: Operations.CheckInLicenseRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CheckInLicenseError>`
- **Wire**: `POST /#CheckInLicense`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.CheckInLicenseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CheckInLicenseRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsLicenseManagerOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsLicenseManagerOperationsApi` | `xAmzTargetAwsLicenseManagerOperationsApiSchema` | `src/models/xamz-target-aws-license-manager-operations-api.ts` |

### checkoutBorrowLicense

- **Signature**: `checkoutBorrowLicense(request: Operations.CheckoutBorrowLicenseRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CheckoutBorrowLicenseError>`
- **Wire**: `POST /#CheckoutBorrowLicense`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.CheckoutBorrowLicenseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error308"` [308] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CheckoutBorrowLicenseRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCheckoutBorrowLicense` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCheckoutBorrowLicense` | `xAmzTargetCheckoutBorrowLicenseSchema` | `src/models/xamz-target-checkout-borrow-license.ts` |

### checkoutLicense

- **Signature**: `checkoutLicense(request: Operations.CheckoutLicenseRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CheckoutLicenseError>`
- **Wire**: `POST /#CheckoutLicense`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.CheckoutLicenseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error308"` [308] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CheckoutLicenseRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCheckoutLicense` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCheckoutLicense` | `xAmzTargetCheckoutLicenseSchema` | `src/models/xamz-target-checkout-license.ts` |

### createGrantVersion

- **Signature**: `createGrantVersion(request: Operations.CreateGrantVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CreateGrantVersionError>`
- **Wire**: `POST /#CreateGrantVersion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.CreateGrantVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateGrantVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateGrantVersion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateGrantVersion` | `xAmzTargetCreateGrantVersionSchema` | `src/models/xamz-target-create-grant-version.ts` |

### createLicenseVersion

- **Signature**: `createLicenseVersion(request: Operations.CreateLicenseVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CreateLicenseVersionError>`
- **Wire**: `POST /#CreateLicenseVersion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.CreateLicenseVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error429"` [429] no body · `"error308"` [308] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateLicenseVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateLicenseVersion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateLicenseVersion` | `xAmzTargetCreateLicenseVersionSchema` | `src/models/xamz-target-create-license-version.ts` |

### extendLicenseConsumption

- **Signature**: `extendLicenseConsumption(request: Operations.ExtendLicenseConsumptionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ExtendLicenseConsumptionError>`
- **Wire**: `POST /#ExtendLicenseConsumption`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.ExtendLicenseConsumptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ExtendLicenseConsumptionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetExtendLicenseConsumption` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetExtendLicenseConsumption` | `xAmzTargetExtendLicenseConsumptionSchema` | `src/models/xamz-target-extend-license-consumption.ts` |

### getAccessToken

- **Signature**: `getAccessToken(request: Operations.GetAccessTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetAccessTokenError>`
- **Wire**: `POST /#GetAccessToken`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.GetAccessTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAccessTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAccessToken` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAccessToken` | `xAmzTargetGetAccessTokenSchema` | `src/models/xamz-target-get-access-token.ts` |

### getLicenseUsage

- **Signature**: `getLicenseUsage(request: Operations.GetLicenseUsageRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetLicenseUsageError>`
- **Wire**: `POST /#GetLicenseUsage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.GetLicenseUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetLicenseUsageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLicenseUsage` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLicenseUsage` | `xAmzTargetGetLicenseUsageSchema` | `src/models/xamz-target-get-license-usage.ts` |

### getServiceSettings

- **Signature**: `getServiceSettings(request: Operations.GetServiceSettingsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetServiceSettingsError>`
- **Wire**: `POST /#GetServiceSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.GetServiceSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetServiceSettingsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetServiceSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetServiceSettings` | `xAmzTargetGetServiceSettingsSchema` | `src/models/xamz-target-get-service-settings.ts` |

### getServiceSettingsAwsLicenseManagerOperationsApi

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getServiceSettingsAwsLicenseManagerOperationsApi(options?: RequestOptions): ApiPromise<LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse, Operations.GetServiceSettingsAwsLicenseManagerOperationsApiError>`
- **Wire**: `POST /subscription/GetServiceSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.GetServiceSettingsAwsLicenseManagerOperationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse` | `licenseManagerLinuxSubscriptionsGetServiceSettingsResponseSchema` | `src/models/license-manager-linux-subscriptions-get-service-settings-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAssetsForLicenseAssetGroup

- **Signature**: `listAssetsForLicenseAssetGroup(request: Operations.ListAssetsForLicenseAssetGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAssetsForLicenseAssetGroupError>`
- **Wire**: `POST /#ListAssetsForLicenseAssetGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.ListAssetsForLicenseAssetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAssetsForLicenseAssetGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAssetsForLicenseAssetGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAssetsForLicenseAssetGroup` | `xAmzTargetListAssetsForLicenseAssetGroupSchema` | `src/models/xamz-target-list-assets-for-license-asset-group.ts` |

### listAssociationsForLicenseConfiguration

- **Signature**: `listAssociationsForLicenseConfiguration(request: Operations.ListAssociationsForLicenseConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAssociationsForLicenseConfigurationError>`
- **Wire**: `POST /#ListAssociationsForLicenseConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.ListAssociationsForLicenseConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAssociationsForLicenseConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAssociationsForLicenseConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAssociationsForLicenseConfiguration` | `xAmzTargetListAssociationsForLicenseConfigurationSchema` | `src/models/xamz-target-list-associations-for-license-configuration.ts` |

### listDistributedGrants

- **Signature**: `listDistributedGrants(request: Operations.ListDistributedGrantsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListDistributedGrantsError>`
- **Wire**: `POST /#ListDistributedGrants`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.ListDistributedGrantsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListDistributedGrantsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDistributedGrants` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDistributedGrants` | `xAmzTargetListDistributedGrantsSchema` | `src/models/xamz-target-list-distributed-grants.ts` |

### listFailuresForLicenseConfigurationOperations

- **Signature**: `listFailuresForLicenseConfigurationOperations(request: Operations.ListFailuresForLicenseConfigurationOperationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListFailuresForLicenseConfigurationOperationsError>`
- **Wire**: `POST /#ListFailuresForLicenseConfigurationOperations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.ListFailuresForLicenseConfigurationOperationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListFailuresForLicenseConfigurationOperationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFailuresForLicenseConfigurationOperations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFailuresForLicenseConfigurationOperations` | `xAmzTargetListFailuresForLicenseConfigurationOperationsSchema` | `src/models/xamz-target-list-failures-for-license-configuration-operations.ts` |

### listInstances

- **Server**: `defaultAwsLicenseManagerIdentityProviderApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listInstances(request?: Operations.ListInstancesRequest, options?: RequestOptions): ApiPromise<ListInstancesResponse, Operations.ListInstancesError>`
- **Wire**: `POST /instance/ListInstances`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListInstancesResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.ListInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"licenseManagerUserSubscriptionsAccessDeniedException"` [400] `LicenseManagerUserSubscriptionsAccessDeniedException` · `"licenseManagerUserSubscriptionsConflictException"` [500] `LicenseManagerUserSubscriptionsConflictException` · `"licenseManagerUserSubscriptionsResourceNotFoundException"` [404] `LicenseManagerUserSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListInstancesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `InstanceListInstancesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstanceListInstancesRequest` | `instanceListInstancesRequestSchema` | `src/models/instance-list-instances-request.ts` |
| `ListInstancesResponse` | `listInstancesResponseSchema` | `src/models/list-instances-response.ts` |
| `LicenseManagerUserSubscriptionsAccessDeniedException` | `licenseManagerUserSubscriptionsAccessDeniedExceptionSchema` | `src/models/license-manager-user-subscriptions-access-denied-exception.ts` |
| `LicenseManagerUserSubscriptionsConflictException` | `licenseManagerUserSubscriptionsConflictExceptionSchema` | `src/models/license-manager-user-subscriptions-conflict-exception.ts` |
| `LicenseManagerUserSubscriptionsResourceNotFoundException` | `licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-user-subscriptions-resource-not-found-exception.ts` |

### listLicenseSpecificationsForResource

- **Signature**: `listLicenseSpecificationsForResource(request: Operations.ListLicenseSpecificationsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListLicenseSpecificationsForResourceError>`
- **Wire**: `POST /#ListLicenseSpecificationsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.ListLicenseSpecificationsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListLicenseSpecificationsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLicenseSpecificationsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLicenseSpecificationsForResource` | `xAmzTargetListLicenseSpecificationsForResourceSchema` | `src/models/xamz-target-list-license-specifications-for-resource.ts` |

### listLicenseVersions

- **Signature**: `listLicenseVersions(request: Operations.ListLicenseVersionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListLicenseVersionsError>`
- **Wire**: `POST /#ListLicenseVersions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.ListLicenseVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListLicenseVersionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLicenseVersions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLicenseVersions` | `xAmzTargetListLicenseVersionsSchema` | `src/models/xamz-target-list-license-versions.ts` |

### listReceivedGrants

- **Signature**: `listReceivedGrants(request: Operations.ListReceivedGrantsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListReceivedGrantsError>`
- **Wire**: `POST /#ListReceivedGrants`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.ListReceivedGrantsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListReceivedGrantsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListReceivedGrants` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListReceivedGrants` | `xAmzTargetListReceivedGrantsSchema` | `src/models/xamz-target-list-received-grants.ts` |

### listReceivedGrantsForOrganization

- **Signature**: `listReceivedGrantsForOrganization(request: Operations.ListReceivedGrantsForOrganizationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListReceivedGrantsForOrganizationError>`
- **Wire**: `POST /#ListReceivedGrantsForOrganization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.ListReceivedGrantsForOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListReceivedGrantsForOrganizationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListReceivedGrantsForOrganization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListReceivedGrantsForOrganization` | `xAmzTargetListReceivedGrantsForOrganizationSchema` | `src/models/xamz-target-list-received-grants-for-organization.ts` |

### listReceivedLicenses

- **Signature**: `listReceivedLicenses(request: Operations.ListReceivedLicensesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListReceivedLicensesError>`
- **Wire**: `POST /#ListReceivedLicenses`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.ListReceivedLicensesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListReceivedLicensesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListReceivedLicenses` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListReceivedLicenses` | `xAmzTargetListReceivedLicensesSchema` | `src/models/xamz-target-list-received-licenses.ts` |

### listReceivedLicensesForOrganization

- **Signature**: `listReceivedLicensesForOrganization(request: Operations.ListReceivedLicensesForOrganizationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListReceivedLicensesForOrganizationError>`
- **Wire**: `POST /#ListReceivedLicensesForOrganization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.ListReceivedLicensesForOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListReceivedLicensesForOrganizationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListReceivedLicensesForOrganization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListReceivedLicensesForOrganization` | `xAmzTargetListReceivedLicensesForOrganizationSchema` | `src/models/xamz-target-list-received-licenses-for-organization.ts` |

### listResourceInventory

- **Signature**: `listResourceInventory(request: Operations.ListResourceInventoryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListResourceInventoryError>`
- **Wire**: `POST /#ListResourceInventory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.ListResourceInventoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error424"` [424] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListResourceInventoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListResourceInventory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListResourceInventory` | `xAmzTargetListResourceInventorySchema` | `src/models/xamz-target-list-resource-inventory.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: Operations.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTagsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### listTagsForResource1

- **Server**: `defaultAwsLicenseManagerIdentityProviderApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResource1(request: Operations.ListTagsForResource1Request, options?: RequestOptions): ApiPromise<LicenseManagerUserSubscriptionsListTagsForResourceResponse, Operations.ListTagsForResource1Error>`
- **Wire**: `GET /tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `LicenseManagerUserSubscriptionsListTagsForResourceResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.ListTagsForResource1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"licenseManagerUserSubscriptionsResourceNotFoundException"` [404] `LicenseManagerUserSubscriptionsResourceNotFoundException` · `"licenseManagerUserSubscriptionsValidationException"` [400] `LicenseManagerUserSubscriptionsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTagsForResource1Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `LicenseManagerUserSubscriptionsListTagsForResourceResponse` | `licenseManagerUserSubscriptionsListTagsForResourceResponseSchema` | `src/models/license-manager-user-subscriptions-list-tags-for-resource-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `LicenseManagerUserSubscriptionsResourceNotFoundException` | `licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-user-subscriptions-resource-not-found-exception.ts` |
| `LicenseManagerUserSubscriptionsValidationException` | `licenseManagerUserSubscriptionsValidationExceptionSchema` | `src/models/license-manager-user-subscriptions-validation-exception.ts` |

### listTagsForResourceAwsLicenseManagerOperationsApi

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResourceAwsLicenseManagerOperationsApi(request: Operations.ListTagsForResourceAwsLicenseManagerOperationsApiRequest, options?: RequestOptions): ApiPromise<LicenseManagerLinuxSubscriptionsListTagsForResourceResponse, Operations.ListTagsForResourceAwsLicenseManagerOperationsApiError>`
- **Wire**: `GET /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `LicenseManagerLinuxSubscriptionsListTagsForResourceResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.ListTagsForResourceAwsLicenseManagerOperationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"licenseManagerLinuxSubscriptionsResourceNotFoundException"` [400] `LicenseManagerLinuxSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTagsForResourceAwsLicenseManagerOperationsApiRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `LicenseManagerLinuxSubscriptionsListTagsForResourceResponse` | `licenseManagerLinuxSubscriptionsListTagsForResourceResponseSchema` | `src/models/license-manager-linux-subscriptions-list-tags-for-resource-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `LicenseManagerLinuxSubscriptionsResourceNotFoundException` | `licenseManagerLinuxSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-linux-subscriptions-resource-not-found-exception.ts` |

### listUsageForLicenseConfiguration

- **Signature**: `listUsageForLicenseConfiguration(request: Operations.ListUsageForLicenseConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListUsageForLicenseConfigurationError>`
- **Wire**: `POST /#ListUsageForLicenseConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.ListUsageForLicenseConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListUsageForLicenseConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListUsageForLicenseConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListUsageForLicenseConfiguration` | `xAmzTargetListUsageForLicenseConfigurationSchema` | `src/models/xamz-target-list-usage-for-license-configuration.ts` |

### tagResource

- **Signature**: `tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### tagResource1

- **Server**: `defaultAwsLicenseManagerIdentityProviderApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResource1(request: Operations.TagResource1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.TagResource1Error>`
- **Wire**: `PUT /tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.TagResource1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"licenseManagerUserSubscriptionsResourceNotFoundException"` [404] `LicenseManagerUserSubscriptionsResourceNotFoundException` · `"licenseManagerUserSubscriptionsValidationException"` [400] `LicenseManagerUserSubscriptionsValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResource1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |
| `body` | `body` | — | `TagsRequestTagResource` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsRequestTagResource` | `tagsRequestTagResourceSchema` | `src/models/tags-request-tag-resource.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `LicenseManagerUserSubscriptionsResourceNotFoundException` | `licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-user-subscriptions-resource-not-found-exception.ts` |
| `LicenseManagerUserSubscriptionsValidationException` | `licenseManagerUserSubscriptionsValidationExceptionSchema` | `src/models/license-manager-user-subscriptions-validation-exception.ts` |

### tagResourceAwsLicenseManagerOperationsApi

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResourceAwsLicenseManagerOperationsApi(request: Operations.TagResourceAwsLicenseManagerOperationsApiRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.TagResourceAwsLicenseManagerOperationsApiError>`
- **Wire**: `PUT /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.TagResourceAwsLicenseManagerOperationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"licenseManagerLinuxSubscriptionsResourceNotFoundException"` [400] `LicenseManagerLinuxSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceAwsLicenseManagerOperationsApiRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |
| `body` | `body` | `TagsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsRequest` | `tagsRequestSchema` | `src/models/tags-request.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `LicenseManagerLinuxSubscriptionsResourceNotFoundException` | `licenseManagerLinuxSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-linux-subscriptions-resource-not-found-exception.ts` |

### untagResource

- **Signature**: `untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### untagResource1

- **Server**: `defaultAwsLicenseManagerIdentityProviderApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResource1(request: Operations.UntagResource1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UntagResource1Error>`
- **Wire**: `DELETE /tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.UntagResource1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"licenseManagerUserSubscriptionsResourceNotFoundException"` [404] `LicenseManagerUserSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResource1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |
| `tagKeys` | `query` | — | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `LicenseManagerUserSubscriptionsResourceNotFoundException` | `licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-user-subscriptions-resource-not-found-exception.ts` |

### untagResourceAwsLicenseManagerOperationsApi

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResourceAwsLicenseManagerOperationsApi(request: Operations.UntagResourceAwsLicenseManagerOperationsApiRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UntagResourceAwsLicenseManagerOperationsApiError>`
- **Wire**: `DELETE /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.UntagResourceAwsLicenseManagerOperationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"licenseManagerLinuxSubscriptionsResourceNotFoundException"` [400] `LicenseManagerLinuxSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceAwsLicenseManagerOperationsApiRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |
| `tagKeys` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `LicenseManagerLinuxSubscriptionsResourceNotFoundException` | `licenseManagerLinuxSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-linux-subscriptions-resource-not-found-exception.ts` |

### updateLicenseSpecificationsForResource

- **Signature**: `updateLicenseSpecificationsForResource(request: Operations.UpdateLicenseSpecificationsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateLicenseSpecificationsForResourceError>`
- **Wire**: `POST /#UpdateLicenseSpecificationsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.UpdateLicenseSpecificationsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error412"` [412] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateLicenseSpecificationsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateLicenseSpecificationsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateLicenseSpecificationsForResource` | `xAmzTargetUpdateLicenseSpecificationsForResourceSchema` | `src/models/xamz-target-update-license-specifications-for-resource.ts` |

### updateServiceSettings

- **Signature**: `updateServiceSettings(request: Operations.UpdateServiceSettingsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateServiceSettingsError>`
- **Wire**: `POST /#UpdateServiceSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.UpdateServiceSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateServiceSettingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateServiceSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateServiceSettings` | `xAmzTargetUpdateServiceSettingsSchema` | `src/models/xamz-target-update-service-settings.ts` |

### updateServiceSettingsAwsLicenseManagerOperationsApi

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateServiceSettingsAwsLicenseManagerOperationsApi(request?: Operations.UpdateServiceSettingsAwsLicenseManagerOperationsApiRequest, options?: RequestOptions): ApiPromise<LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse, Operations.UpdateServiceSettingsAwsLicenseManagerOperationsApiError>`
- **Wire**: `POST /subscription/UpdateServiceSettings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Operations.UpdateServiceSettingsAwsLicenseManagerOperationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateServiceSettingsAwsLicenseManagerOperationsApiRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SubscriptionUpdateServiceSettingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubscriptionUpdateServiceSettingsRequest` | `subscriptionUpdateServiceSettingsRequestSchema` | `src/models/subscription-update-service-settings-request.ts` |
| `LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse` | `licenseManagerLinuxSubscriptionsUpdateServiceSettingsResponseSchema` | `src/models/license-manager-linux-subscriptions-update-service-settings-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

