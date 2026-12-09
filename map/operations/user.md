<!-- Generated file — do not edit; regenerated with the SDK. -->

# User — operations

Accessor: `client.user` · Source: `src/resources/user.ts` · 6 operations · Request and error types: namespace `User`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-license-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateUser

- **Server**: `defaultAwsLicenseManagerIdentityProviderApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateUser(request?: User.AssociateUserRequest, options?: RequestOptions): ApiPromise<AssociateUserResponse, User.AssociateUserError>`
- **Wire**: `POST /user/AssociateUser`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateUserResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `User.AssociateUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"licenseManagerUserSubscriptionsAccessDeniedException"` [400] `LicenseManagerUserSubscriptionsAccessDeniedException` · `"licenseManagerUserSubscriptionsConflictException"` [500] `LicenseManagerUserSubscriptionsConflictException` · `"licenseManagerUserSubscriptionsResourceNotFoundException"` [404] `LicenseManagerUserSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `User.AssociateUserRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UserAssociateUserRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UserAssociateUserRequest` | `userAssociateUserRequestSchema` | `src/models/user-associate-user-request.ts` |
| `AssociateUserResponse` | `associateUserResponseSchema` | `src/models/associate-user-response.ts` |
| `LicenseManagerUserSubscriptionsAccessDeniedException` | `licenseManagerUserSubscriptionsAccessDeniedExceptionSchema` | `src/models/license-manager-user-subscriptions-access-denied-exception.ts` |
| `LicenseManagerUserSubscriptionsConflictException` | `licenseManagerUserSubscriptionsConflictExceptionSchema` | `src/models/license-manager-user-subscriptions-conflict-exception.ts` |
| `LicenseManagerUserSubscriptionsResourceNotFoundException` | `licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-user-subscriptions-resource-not-found-exception.ts` |

### disassociateUser

- **Server**: `defaultAwsLicenseManagerIdentityProviderApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disassociateUser(request?: User.DisassociateUserRequest, options?: RequestOptions): ApiPromise<DisassociateUserResponse, User.DisassociateUserError>`
- **Wire**: `POST /user/DisassociateUser`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisassociateUserResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `User.DisassociateUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"licenseManagerUserSubscriptionsAccessDeniedException"` [400] `LicenseManagerUserSubscriptionsAccessDeniedException` · `"licenseManagerUserSubscriptionsConflictException"` [500] `LicenseManagerUserSubscriptionsConflictException` · `"licenseManagerUserSubscriptionsResourceNotFoundException"` [404] `LicenseManagerUserSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `User.DisassociateUserRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UserDisassociateUserRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UserDisassociateUserRequest` | `userDisassociateUserRequestSchema` | `src/models/user-disassociate-user-request.ts` |
| `DisassociateUserResponse` | `disassociateUserResponseSchema` | `src/models/disassociate-user-response.ts` |
| `LicenseManagerUserSubscriptionsAccessDeniedException` | `licenseManagerUserSubscriptionsAccessDeniedExceptionSchema` | `src/models/license-manager-user-subscriptions-access-denied-exception.ts` |
| `LicenseManagerUserSubscriptionsConflictException` | `licenseManagerUserSubscriptionsConflictExceptionSchema` | `src/models/license-manager-user-subscriptions-conflict-exception.ts` |
| `LicenseManagerUserSubscriptionsResourceNotFoundException` | `licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-user-subscriptions-resource-not-found-exception.ts` |

### listProductSubscriptions

- **Server**: `defaultAwsLicenseManagerIdentityProviderApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listProductSubscriptions(request?: User.ListProductSubscriptionsRequest, options?: RequestOptions): ApiPromise<ListProductSubscriptionsResponse, User.ListProductSubscriptionsError>`
- **Wire**: `POST /user/ListProductSubscriptions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListProductSubscriptionsResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `User.ListProductSubscriptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"licenseManagerUserSubscriptionsAccessDeniedException"` [400] `LicenseManagerUserSubscriptionsAccessDeniedException` · `"licenseManagerUserSubscriptionsConflictException"` [500] `LicenseManagerUserSubscriptionsConflictException` · `"licenseManagerUserSubscriptionsResourceNotFoundException"` [404] `LicenseManagerUserSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `User.ListProductSubscriptionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UserListProductSubscriptionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UserListProductSubscriptionsRequest` | `userListProductSubscriptionsRequestSchema` | `src/models/user-list-product-subscriptions-request.ts` |
| `ListProductSubscriptionsResponse` | `listProductSubscriptionsResponseSchema` | `src/models/list-product-subscriptions-response.ts` |
| `LicenseManagerUserSubscriptionsAccessDeniedException` | `licenseManagerUserSubscriptionsAccessDeniedExceptionSchema` | `src/models/license-manager-user-subscriptions-access-denied-exception.ts` |
| `LicenseManagerUserSubscriptionsConflictException` | `licenseManagerUserSubscriptionsConflictExceptionSchema` | `src/models/license-manager-user-subscriptions-conflict-exception.ts` |
| `LicenseManagerUserSubscriptionsResourceNotFoundException` | `licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-user-subscriptions-resource-not-found-exception.ts` |

### listUserAssociations

- **Server**: `defaultAwsLicenseManagerIdentityProviderApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listUserAssociations(request?: User.ListUserAssociationsRequest, options?: RequestOptions): ApiPromise<ListUserAssociationsResponse, User.ListUserAssociationsError>`
- **Wire**: `POST /user/ListUserAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListUserAssociationsResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `User.ListUserAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"licenseManagerUserSubscriptionsAccessDeniedException"` [400] `LicenseManagerUserSubscriptionsAccessDeniedException` · `"licenseManagerUserSubscriptionsConflictException"` [500] `LicenseManagerUserSubscriptionsConflictException` · `"licenseManagerUserSubscriptionsResourceNotFoundException"` [404] `LicenseManagerUserSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `User.ListUserAssociationsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UserListUserAssociationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UserListUserAssociationsRequest` | `userListUserAssociationsRequestSchema` | `src/models/user-list-user-associations-request.ts` |
| `ListUserAssociationsResponse` | `listUserAssociationsResponseSchema` | `src/models/list-user-associations-response.ts` |
| `LicenseManagerUserSubscriptionsAccessDeniedException` | `licenseManagerUserSubscriptionsAccessDeniedExceptionSchema` | `src/models/license-manager-user-subscriptions-access-denied-exception.ts` |
| `LicenseManagerUserSubscriptionsConflictException` | `licenseManagerUserSubscriptionsConflictExceptionSchema` | `src/models/license-manager-user-subscriptions-conflict-exception.ts` |
| `LicenseManagerUserSubscriptionsResourceNotFoundException` | `licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-user-subscriptions-resource-not-found-exception.ts` |

### startProductSubscription

- **Server**: `defaultAwsLicenseManagerIdentityProviderApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startProductSubscription(request?: User.StartProductSubscriptionRequest, options?: RequestOptions): ApiPromise<StartProductSubscriptionResponse, User.StartProductSubscriptionError>`
- **Wire**: `POST /user/StartProductSubscription`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartProductSubscriptionResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `User.StartProductSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"licenseManagerUserSubscriptionsAccessDeniedException"` [400] `LicenseManagerUserSubscriptionsAccessDeniedException` · `"licenseManagerUserSubscriptionsConflictException"` [500] `LicenseManagerUserSubscriptionsConflictException` · `"licenseManagerUserSubscriptionsResourceNotFoundException"` [404] `LicenseManagerUserSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `User.StartProductSubscriptionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UserStartProductSubscriptionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UserStartProductSubscriptionRequest` | `userStartProductSubscriptionRequestSchema` | `src/models/user-start-product-subscription-request.ts` |
| `StartProductSubscriptionResponse` | `startProductSubscriptionResponseSchema` | `src/models/start-product-subscription-response.ts` |
| `LicenseManagerUserSubscriptionsAccessDeniedException` | `licenseManagerUserSubscriptionsAccessDeniedExceptionSchema` | `src/models/license-manager-user-subscriptions-access-denied-exception.ts` |
| `LicenseManagerUserSubscriptionsConflictException` | `licenseManagerUserSubscriptionsConflictExceptionSchema` | `src/models/license-manager-user-subscriptions-conflict-exception.ts` |
| `LicenseManagerUserSubscriptionsResourceNotFoundException` | `licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-user-subscriptions-resource-not-found-exception.ts` |

### stopProductSubscription

- **Server**: `defaultAwsLicenseManagerIdentityProviderApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `stopProductSubscription(request?: User.StopProductSubscriptionRequest, options?: RequestOptions): ApiPromise<StopProductSubscriptionResponse, User.StopProductSubscriptionError>`
- **Wire**: `POST /user/StopProductSubscription`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopProductSubscriptionResponse`
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `User.StopProductSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"licenseManagerUserSubscriptionsAccessDeniedException"` [400] `LicenseManagerUserSubscriptionsAccessDeniedException` · `"licenseManagerUserSubscriptionsConflictException"` [500] `LicenseManagerUserSubscriptionsConflictException` · `"licenseManagerUserSubscriptionsResourceNotFoundException"` [404] `LicenseManagerUserSubscriptionsResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `User.StopProductSubscriptionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UserStopProductSubscriptionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UserStopProductSubscriptionRequest` | `userStopProductSubscriptionRequestSchema` | `src/models/user-stop-product-subscription-request.ts` |
| `StopProductSubscriptionResponse` | `stopProductSubscriptionResponseSchema` | `src/models/stop-product-subscription-response.ts` |
| `LicenseManagerUserSubscriptionsAccessDeniedException` | `licenseManagerUserSubscriptionsAccessDeniedExceptionSchema` | `src/models/license-manager-user-subscriptions-access-denied-exception.ts` |
| `LicenseManagerUserSubscriptionsConflictException` | `licenseManagerUserSubscriptionsConflictExceptionSchema` | `src/models/license-manager-user-subscriptions-conflict-exception.ts` |
| `LicenseManagerUserSubscriptionsResourceNotFoundException` | `licenseManagerUserSubscriptionsResourceNotFoundExceptionSchema` | `src/models/license-manager-user-subscriptions-resource-not-found-exception.ts` |

