<!-- Generated file — do not edit; regenerated with the SDK. -->

# SubscriptionApi — operations

Accessor: `client.subscriptionApi` · Source: `src/resources/subscription-api.ts` · 8 operations · Request and error types: namespace `SubscriptionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-license-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deregisterSubscriptionProvider

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deregisterSubscriptionProvider(request?: SubscriptionApi.DeregisterSubscriptionProviderRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, SubscriptionApi.DeregisterSubscriptionProviderError>`
- **Wire**: `POST /subscription/DeregisterSubscriptionProvider`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `SubscriptionApi.DeregisterSubscriptionProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"licenseManagerLinuxSubscriptionsResourceNotFoundException"` [400] `LicenseManagerLinuxSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionApi.DeregisterSubscriptionProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SubscriptionDeregisterSubscriptionProviderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubscriptionDeregisterSubscriptionProviderRequest` | `subscriptionDeregisterSubscriptionProviderRequestSchema` | `src/models/subscription-deregister-subscription-provider-request.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `LicenseManagerLinuxSubscriptionsResourceNotFoundException` | `licenseManagerLinuxSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-linux-subscriptions-resource-not-found-exception.ts` |

### getRegisteredSubscriptionProvider

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRegisteredSubscriptionProvider(request?: SubscriptionApi.GetRegisteredSubscriptionProviderRequest, options?: RequestOptions): ApiPromise<GetRegisteredSubscriptionProviderResponse, SubscriptionApi.GetRegisteredSubscriptionProviderError>`
- **Wire**: `POST /subscription/GetRegisteredSubscriptionProvider`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetRegisteredSubscriptionProviderResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `SubscriptionApi.GetRegisteredSubscriptionProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"licenseManagerLinuxSubscriptionsResourceNotFoundException"` [400] `LicenseManagerLinuxSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionApi.GetRegisteredSubscriptionProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SubscriptionGetRegisteredSubscriptionProviderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubscriptionGetRegisteredSubscriptionProviderRequest` | `subscriptionGetRegisteredSubscriptionProviderRequestSchema` | `src/models/subscription-get-registered-subscription-provider-request.ts` |
| `GetRegisteredSubscriptionProviderResponse` | `getRegisteredSubscriptionProviderResponseSchema` | `src/models/get-registered-subscription-provider-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `LicenseManagerLinuxSubscriptionsResourceNotFoundException` | `licenseManagerLinuxSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-linux-subscriptions-resource-not-found-exception.ts` |

### getServiceSettings2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getServiceSettings2(options?: RequestOptions): ApiPromise<LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse, SubscriptionApi.GetServiceSettings2Error>`
- **Wire**: `POST /subscription/GetServiceSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `SubscriptionApi.GetServiceSettings2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse` | `licenseManagerLinuxSubscriptionsGetServiceSettingsResponseSchema` | `src/models/license-manager-linux-subscriptions-get-service-settings-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listLinuxSubscriptionInstances

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listLinuxSubscriptionInstances(request?: SubscriptionApi.ListLinuxSubscriptionInstancesRequest, options?: RequestOptions): ApiPromise<ListLinuxSubscriptionInstancesResponse, SubscriptionApi.ListLinuxSubscriptionInstancesError>`
- **Wire**: `POST /subscription/ListLinuxSubscriptionInstances`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListLinuxSubscriptionInstancesResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `SubscriptionApi.ListLinuxSubscriptionInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionApi.ListLinuxSubscriptionInstancesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SubscriptionListLinuxSubscriptionInstancesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubscriptionListLinuxSubscriptionInstancesRequest` | `subscriptionListLinuxSubscriptionInstancesRequestSchema` | `src/models/subscription-list-linux-subscription-instances-request.ts` |
| `ListLinuxSubscriptionInstancesResponse` | `listLinuxSubscriptionInstancesResponseSchema` | `src/models/list-linux-subscription-instances-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listLinuxSubscriptions

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listLinuxSubscriptions(request?: SubscriptionApi.ListLinuxSubscriptionsRequest, options?: RequestOptions): ApiPromise<ListLinuxSubscriptionsResponse, SubscriptionApi.ListLinuxSubscriptionsError>`
- **Wire**: `POST /subscription/ListLinuxSubscriptions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListLinuxSubscriptionsResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `SubscriptionApi.ListLinuxSubscriptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionApi.ListLinuxSubscriptionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SubscriptionListLinuxSubscriptionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubscriptionListLinuxSubscriptionsRequest` | `subscriptionListLinuxSubscriptionsRequestSchema` | `src/models/subscription-list-linux-subscriptions-request.ts` |
| `ListLinuxSubscriptionsResponse` | `listLinuxSubscriptionsResponseSchema` | `src/models/list-linux-subscriptions-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listRegisteredSubscriptionProviders

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRegisteredSubscriptionProviders(request?: SubscriptionApi.ListRegisteredSubscriptionProvidersRequest, options?: RequestOptions): ApiPromise<ListRegisteredSubscriptionProvidersResponse, SubscriptionApi.ListRegisteredSubscriptionProvidersError>`
- **Wire**: `POST /subscription/ListRegisteredSubscriptionProviders`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListRegisteredSubscriptionProvidersResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `SubscriptionApi.ListRegisteredSubscriptionProvidersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionApi.ListRegisteredSubscriptionProvidersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SubscriptionListRegisteredSubscriptionProvidersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubscriptionListRegisteredSubscriptionProvidersRequest` | `subscriptionListRegisteredSubscriptionProvidersRequestSchema` | `src/models/subscription-list-registered-subscription-providers-request.ts` |
| `ListRegisteredSubscriptionProvidersResponse` | `listRegisteredSubscriptionProvidersResponseSchema` | `src/models/list-registered-subscription-providers-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### registerSubscriptionProvider

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `registerSubscriptionProvider(request?: SubscriptionApi.RegisterSubscriptionProviderRequest, options?: RequestOptions): ApiPromise<RegisterSubscriptionProviderResponse, SubscriptionApi.RegisterSubscriptionProviderError>`
- **Wire**: `POST /subscription/RegisterSubscriptionProvider`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterSubscriptionProviderResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `SubscriptionApi.RegisterSubscriptionProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionApi.RegisterSubscriptionProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SubscriptionRegisterSubscriptionProviderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubscriptionRegisterSubscriptionProviderRequest` | `subscriptionRegisterSubscriptionProviderRequestSchema` | `src/models/subscription-register-subscription-provider-request.ts` |
| `RegisterSubscriptionProviderResponse` | `registerSubscriptionProviderResponseSchema` | `src/models/register-subscription-provider-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateServiceSettings2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateServiceSettings2(request?: SubscriptionApi.UpdateServiceSettings2Request, options?: RequestOptions): ApiPromise<LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse, SubscriptionApi.UpdateServiceSettings2Error>`
- **Wire**: `POST /subscription/UpdateServiceSettings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `SubscriptionApi.UpdateServiceSettings2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [400] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionApi.UpdateServiceSettings2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SubscriptionUpdateServiceSettingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubscriptionUpdateServiceSettingsRequest` | `subscriptionUpdateServiceSettingsRequestSchema` | `src/models/subscription-update-service-settings-request.ts` |
| `LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse` | `licenseManagerLinuxSubscriptionsUpdateServiceSettingsResponseSchema` | `src/models/license-manager-linux-subscriptions-update-service-settings-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

