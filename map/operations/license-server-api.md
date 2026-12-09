<!-- Generated file — do not edit; regenerated with the SDK. -->

# LicenseServerApi — operations

Accessor: `client.licenseServerApi` · Source: `src/resources/license-server-api.ts` · 3 operations · Request and error types: namespace `LicenseServerApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-license-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLicenseServerEndpoint

- **Server**: `defaultAwsLicenseManagerIdentityProviderApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createLicenseServerEndpoint(request?: LicenseServerApi.CreateLicenseServerEndpointRequest, options?: RequestOptions): ApiPromise<CreateLicenseServerEndpointResponse, LicenseServerApi.CreateLicenseServerEndpointError>`
- **Wire**: `POST /license-server/CreateLicenseServerEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateLicenseServerEndpointResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseServerApi.CreateLicenseServerEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"licenseManagerUserSubscriptionsAccessDeniedException"` [400] `LicenseManagerUserSubscriptionsAccessDeniedException` · `"licenseManagerUserSubscriptionsConflictException"` [500] `LicenseManagerUserSubscriptionsConflictException` · `"licenseManagerUserSubscriptionsResourceNotFoundException"` [404] `LicenseManagerUserSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseServerApi.CreateLicenseServerEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `LicenseServerCreateLicenseServerEndpointRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `LicenseServerCreateLicenseServerEndpointRequest` | `licenseServerCreateLicenseServerEndpointRequestSchema` | `src/models/license-server-create-license-server-endpoint-request.ts` |
| `CreateLicenseServerEndpointResponse` | `createLicenseServerEndpointResponseSchema` | `src/models/create-license-server-endpoint-response.ts` |
| `LicenseManagerUserSubscriptionsAccessDeniedException` | `licenseManagerUserSubscriptionsAccessDeniedExceptionSchema` | `src/models/license-manager-user-subscriptions-access-denied-exception.ts` |
| `LicenseManagerUserSubscriptionsConflictException` | `licenseManagerUserSubscriptionsConflictExceptionSchema` | `src/models/license-manager-user-subscriptions-conflict-exception.ts` |
| `LicenseManagerUserSubscriptionsResourceNotFoundException` | `licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-user-subscriptions-resource-not-found-exception.ts` |

### deleteLicenseServerEndpoint

- **Server**: `defaultAwsLicenseManagerIdentityProviderApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteLicenseServerEndpoint(request?: LicenseServerApi.DeleteLicenseServerEndpointRequest, options?: RequestOptions): ApiPromise<DeleteLicenseServerEndpointResponse, LicenseServerApi.DeleteLicenseServerEndpointError>`
- **Wire**: `POST /license-server/DeleteLicenseServerEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteLicenseServerEndpointResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseServerApi.DeleteLicenseServerEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"licenseManagerUserSubscriptionsAccessDeniedException"` [400] `LicenseManagerUserSubscriptionsAccessDeniedException` · `"licenseManagerUserSubscriptionsConflictException"` [500] `LicenseManagerUserSubscriptionsConflictException` · `"licenseManagerUserSubscriptionsResourceNotFoundException"` [404] `LicenseManagerUserSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseServerApi.DeleteLicenseServerEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `LicenseServerDeleteLicenseServerEndpointRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `LicenseServerDeleteLicenseServerEndpointRequest` | `licenseServerDeleteLicenseServerEndpointRequestSchema` | `src/models/license-server-delete-license-server-endpoint-request.ts` |
| `DeleteLicenseServerEndpointResponse` | `deleteLicenseServerEndpointResponseSchema` | `src/models/delete-license-server-endpoint-response.ts` |
| `LicenseManagerUserSubscriptionsAccessDeniedException` | `licenseManagerUserSubscriptionsAccessDeniedExceptionSchema` | `src/models/license-manager-user-subscriptions-access-denied-exception.ts` |
| `LicenseManagerUserSubscriptionsConflictException` | `licenseManagerUserSubscriptionsConflictExceptionSchema` | `src/models/license-manager-user-subscriptions-conflict-exception.ts` |
| `LicenseManagerUserSubscriptionsResourceNotFoundException` | `licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-user-subscriptions-resource-not-found-exception.ts` |

### listLicenseServerEndpoints

- **Server**: `defaultAwsLicenseManagerIdentityProviderApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listLicenseServerEndpoints(request?: LicenseServerApi.ListLicenseServerEndpointsRequest, options?: RequestOptions): ApiPromise<ListLicenseServerEndpointsResponse, LicenseServerApi.ListLicenseServerEndpointsError>`
- **Wire**: `POST /license-server/ListLicenseServerEndpoints`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListLicenseServerEndpointsResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseServerApi.ListLicenseServerEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"licenseManagerUserSubscriptionsAccessDeniedException"` [400] `LicenseManagerUserSubscriptionsAccessDeniedException` · `"licenseManagerUserSubscriptionsConflictException"` [500] `LicenseManagerUserSubscriptionsConflictException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseServerApi.ListLicenseServerEndpointsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `LicenseServerListLicenseServerEndpointsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `LicenseServerListLicenseServerEndpointsRequest` | `licenseServerListLicenseServerEndpointsRequestSchema` | `src/models/license-server-list-license-server-endpoints-request.ts` |
| `ListLicenseServerEndpointsResponse` | `listLicenseServerEndpointsResponseSchema` | `src/models/list-license-server-endpoints-response.ts` |
| `LicenseManagerUserSubscriptionsAccessDeniedException` | `licenseManagerUserSubscriptionsAccessDeniedExceptionSchema` | `src/models/license-manager-user-subscriptions-access-denied-exception.ts` |
| `LicenseManagerUserSubscriptionsConflictException` | `licenseManagerUserSubscriptionsConflictExceptionSchema` | `src/models/license-manager-user-subscriptions-conflict-exception.ts` |

