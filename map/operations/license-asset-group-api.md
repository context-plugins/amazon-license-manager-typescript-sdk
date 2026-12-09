<!-- Generated file — do not edit; regenerated with the SDK. -->

# LicenseAssetGroupApi — operations

Accessor: `client.licenseAssetGroupApi` · Source: `src/resources/license-asset-group-api.ts` · 5 operations · Request and error types: namespace `LicenseAssetGroupApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-license-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLicenseAssetGroup

- **Signature**: `createLicenseAssetGroup(request: LicenseAssetGroupApi.CreateLicenseAssetGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseAssetGroupApi.CreateLicenseAssetGroupError>`
- **Wire**: `POST /#CreateLicenseAssetGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseAssetGroupApi.CreateLicenseAssetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseAssetGroupApi.CreateLicenseAssetGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsLicenseManagerLicenseAssetGroupApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsLicenseManagerLicenseAssetGroupApi` | `xAmzTargetAwsLicenseManagerLicenseAssetGroupApiSchema` | `src/models/xamz-target-aws-license-manager-license-asset-group-api.ts` |

### deleteLicenseAssetGroup

- **Signature**: `deleteLicenseAssetGroup(request: LicenseAssetGroupApi.DeleteLicenseAssetGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseAssetGroupApi.DeleteLicenseAssetGroupError>`
- **Wire**: `POST /#DeleteLicenseAssetGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseAssetGroupApi.DeleteLicenseAssetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseAssetGroupApi.DeleteLicenseAssetGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteLicenseAssetGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteLicenseAssetGroup` | `xAmzTargetDeleteLicenseAssetGroupSchema` | `src/models/xamz-target-delete-license-asset-group.ts` |

### getLicenseAssetGroup

- **Signature**: `getLicenseAssetGroup(request: LicenseAssetGroupApi.GetLicenseAssetGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseAssetGroupApi.GetLicenseAssetGroupError>`
- **Wire**: `POST /#GetLicenseAssetGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseAssetGroupApi.GetLicenseAssetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseAssetGroupApi.GetLicenseAssetGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLicenseAssetGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLicenseAssetGroup` | `xAmzTargetGetLicenseAssetGroupSchema` | `src/models/xamz-target-get-license-asset-group.ts` |

### listLicenseAssetGroups

- **Signature**: `listLicenseAssetGroups(request: LicenseAssetGroupApi.ListLicenseAssetGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseAssetGroupApi.ListLicenseAssetGroupsError>`
- **Wire**: `POST /#ListLicenseAssetGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseAssetGroupApi.ListLicenseAssetGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseAssetGroupApi.ListLicenseAssetGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLicenseAssetGroups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLicenseAssetGroups` | `xAmzTargetListLicenseAssetGroupsSchema` | `src/models/xamz-target-list-license-asset-groups.ts` |

### updateLicenseAssetGroup

- **Signature**: `updateLicenseAssetGroup(request: LicenseAssetGroupApi.UpdateLicenseAssetGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseAssetGroupApi.UpdateLicenseAssetGroupError>`
- **Wire**: `POST /#UpdateLicenseAssetGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseAssetGroupApi.UpdateLicenseAssetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseAssetGroupApi.UpdateLicenseAssetGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateLicenseAssetGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateLicenseAssetGroup` | `xAmzTargetUpdateLicenseAssetGroupSchema` | `src/models/xamz-target-update-license-asset-group.ts` |

