<!-- Generated file — do not edit; regenerated with the SDK. -->

# IdentityProviderApi — operations

Accessor: `client.identityProviderApi` · Source: `src/resources/identity-provider-api.ts` · 4 operations · Request and error types: namespace `IdentityProviderApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-license-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deregisterIdentityProvider

- **Server**: `defaultAwsLicenseManagerIdentityProviderApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deregisterIdentityProvider(request?: IdentityProviderApi.DeregisterIdentityProviderRequest, options?: RequestOptions): ApiPromise<DeregisterIdentityProviderResponse, IdentityProviderApi.DeregisterIdentityProviderError>`
- **Wire**: `POST /identity-provider/DeregisterIdentityProvider`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeregisterIdentityProviderResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `IdentityProviderApi.DeregisterIdentityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"licenseManagerUserSubscriptionsAccessDeniedException"` [400] `LicenseManagerUserSubscriptionsAccessDeniedException` · `"licenseManagerUserSubscriptionsConflictException"` [500] `LicenseManagerUserSubscriptionsConflictException` · `"licenseManagerUserSubscriptionsResourceNotFoundException"` [404] `LicenseManagerUserSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IdentityProviderApi.DeregisterIdentityProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentityProviderDeregisterIdentityProviderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentityProviderDeregisterIdentityProviderRequest` | `identityProviderDeregisterIdentityProviderRequestSchema` | `src/models/identity-provider-deregister-identity-provider-request.ts` |
| `DeregisterIdentityProviderResponse` | `deregisterIdentityProviderResponseSchema` | `src/models/deregister-identity-provider-response.ts` |
| `LicenseManagerUserSubscriptionsAccessDeniedException` | `licenseManagerUserSubscriptionsAccessDeniedExceptionSchema` | `src/models/license-manager-user-subscriptions-access-denied-exception.ts` |
| `LicenseManagerUserSubscriptionsConflictException` | `licenseManagerUserSubscriptionsConflictExceptionSchema` | `src/models/license-manager-user-subscriptions-conflict-exception.ts` |
| `LicenseManagerUserSubscriptionsResourceNotFoundException` | `licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-user-subscriptions-resource-not-found-exception.ts` |

### listIdentityProviders

- **Server**: `defaultAwsLicenseManagerIdentityProviderApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listIdentityProviders(request?: IdentityProviderApi.ListIdentityProvidersRequest, options?: RequestOptions): ApiPromise<ListIdentityProvidersResponse, IdentityProviderApi.ListIdentityProvidersError>`
- **Wire**: `POST /identity-provider/ListIdentityProviders`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListIdentityProvidersResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `IdentityProviderApi.ListIdentityProvidersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"licenseManagerUserSubscriptionsAccessDeniedException"` [400] `LicenseManagerUserSubscriptionsAccessDeniedException` · `"licenseManagerUserSubscriptionsConflictException"` [500] `LicenseManagerUserSubscriptionsConflictException` · `"licenseManagerUserSubscriptionsResourceNotFoundException"` [404] `LicenseManagerUserSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IdentityProviderApi.ListIdentityProvidersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentityProviderListIdentityProvidersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentityProviderListIdentityProvidersRequest` | `identityProviderListIdentityProvidersRequestSchema` | `src/models/identity-provider-list-identity-providers-request.ts` |
| `ListIdentityProvidersResponse` | `listIdentityProvidersResponseSchema` | `src/models/list-identity-providers-response.ts` |
| `LicenseManagerUserSubscriptionsAccessDeniedException` | `licenseManagerUserSubscriptionsAccessDeniedExceptionSchema` | `src/models/license-manager-user-subscriptions-access-denied-exception.ts` |
| `LicenseManagerUserSubscriptionsConflictException` | `licenseManagerUserSubscriptionsConflictExceptionSchema` | `src/models/license-manager-user-subscriptions-conflict-exception.ts` |
| `LicenseManagerUserSubscriptionsResourceNotFoundException` | `licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-user-subscriptions-resource-not-found-exception.ts` |

### registerIdentityProvider

- **Server**: `defaultAwsLicenseManagerIdentityProviderApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `registerIdentityProvider(request?: IdentityProviderApi.RegisterIdentityProviderRequest, options?: RequestOptions): ApiPromise<RegisterIdentityProviderResponse, IdentityProviderApi.RegisterIdentityProviderError>`
- **Wire**: `POST /identity-provider/RegisterIdentityProvider`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterIdentityProviderResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `IdentityProviderApi.RegisterIdentityProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"licenseManagerUserSubscriptionsAccessDeniedException"` [400] `LicenseManagerUserSubscriptionsAccessDeniedException` · `"licenseManagerUserSubscriptionsConflictException"` [500] `LicenseManagerUserSubscriptionsConflictException` · `"licenseManagerUserSubscriptionsResourceNotFoundException"` [404] `LicenseManagerUserSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IdentityProviderApi.RegisterIdentityProviderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentityProviderRegisterIdentityProviderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentityProviderRegisterIdentityProviderRequest` | `identityProviderRegisterIdentityProviderRequestSchema` | `src/models/identity-provider-register-identity-provider-request.ts` |
| `RegisterIdentityProviderResponse` | `registerIdentityProviderResponseSchema` | `src/models/register-identity-provider-response.ts` |
| `LicenseManagerUserSubscriptionsAccessDeniedException` | `licenseManagerUserSubscriptionsAccessDeniedExceptionSchema` | `src/models/license-manager-user-subscriptions-access-denied-exception.ts` |
| `LicenseManagerUserSubscriptionsConflictException` | `licenseManagerUserSubscriptionsConflictExceptionSchema` | `src/models/license-manager-user-subscriptions-conflict-exception.ts` |
| `LicenseManagerUserSubscriptionsResourceNotFoundException` | `licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-user-subscriptions-resource-not-found-exception.ts` |

### updateIdentityProviderSettings

- **Server**: `defaultAwsLicenseManagerIdentityProviderApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateIdentityProviderSettings(request?: IdentityProviderApi.UpdateIdentityProviderSettingsRequest, options?: RequestOptions): ApiPromise<UpdateIdentityProviderSettingsResponse, IdentityProviderApi.UpdateIdentityProviderSettingsError>`
- **Wire**: `POST /identity-provider/UpdateIdentityProviderSettings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateIdentityProviderSettingsResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `IdentityProviderApi.UpdateIdentityProviderSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"licenseManagerUserSubscriptionsAccessDeniedException"` [400] `LicenseManagerUserSubscriptionsAccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IdentityProviderApi.UpdateIdentityProviderSettingsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `IdentityProviderUpdateIdentityProviderSettingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentityProviderUpdateIdentityProviderSettingsRequest` | `identityProviderUpdateIdentityProviderSettingsRequestSchema` | `src/models/identity-provider-update-identity-provider-settings-request.ts` |
| `UpdateIdentityProviderSettingsResponse` | `updateIdentityProviderSettingsResponseSchema` | `src/models/update-identity-provider-settings-response.ts` |
| `LicenseManagerUserSubscriptionsAccessDeniedException` | `licenseManagerUserSubscriptionsAccessDeniedExceptionSchema` | `src/models/license-manager-user-subscriptions-access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |

