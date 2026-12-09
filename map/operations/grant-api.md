<!-- Generated file — do not edit; regenerated with the SDK. -->

# GrantApi — operations

Accessor: `client.grantApi` · Source: `src/resources/grant-api.ts` · 5 operations · Request and error types: namespace `GrantApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-license-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptGrant

- **Signature**: `acceptGrant(request: GrantApi.AcceptGrantRequestParams, options?: RequestOptions): ApiPromise<undefined, GrantApi.AcceptGrantError>`
- **Wire**: `POST /#AcceptGrant`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `GrantApi.AcceptGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GrantApi.AcceptGrantRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### createGrant

- **Signature**: `createGrant(request: GrantApi.CreateGrantRequestParams, options?: RequestOptions): ApiPromise<undefined, GrantApi.CreateGrantError>`
- **Wire**: `POST /#CreateGrant`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `GrantApi.CreateGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GrantApi.CreateGrantRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateGrant` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateGrant` | `xAmzTargetCreateGrantSchema` | `src/models/xamz-target-create-grant.ts` |

### deleteGrant

- **Signature**: `deleteGrant(request: GrantApi.DeleteGrantRequestParams, options?: RequestOptions): ApiPromise<undefined, GrantApi.DeleteGrantError>`
- **Wire**: `POST /#DeleteGrant`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `GrantApi.DeleteGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GrantApi.DeleteGrantRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteGrant` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteGrant` | `xAmzTargetDeleteGrantSchema` | `src/models/xamz-target-delete-grant.ts` |

### getGrant

- **Signature**: `getGrant(request: GrantApi.GetGrantRequestParams, options?: RequestOptions): ApiPromise<undefined, GrantApi.GetGrantError>`
- **Wire**: `POST /#GetGrant`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `GrantApi.GetGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GrantApi.GetGrantRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetGrant` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetGrant` | `xAmzTargetGetGrantSchema` | `src/models/xamz-target-get-grant.ts` |

### rejectGrant

- **Signature**: `rejectGrant(request: GrantApi.RejectGrantRequestParams, options?: RequestOptions): ApiPromise<undefined, GrantApi.RejectGrantError>`
- **Wire**: `POST /#RejectGrant`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `GrantApi.RejectGrantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GrantApi.RejectGrantRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRejectGrant` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRejectGrant` | `xAmzTargetRejectGrantSchema` | `src/models/xamz-target-reject-grant.ts` |

