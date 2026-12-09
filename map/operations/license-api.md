<!-- Generated file — do not edit; regenerated with the SDK. -->

# LicenseApi — operations

Accessor: `client.licenseApi` · Source: `src/resources/license-api.ts` · 4 operations · Request and error types: namespace `LicenseApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-license-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLicense

- **Signature**: `createLicense(request: LicenseApi.CreateLicenseRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseApi.CreateLicenseError>`
- **Wire**: `POST /#CreateLicense`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseApi.CreateLicenseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error308"` [308] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseApi.CreateLicenseRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsLicenseManagerLicenseApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsLicenseManagerLicenseApi` | `xAmzTargetAwsLicenseManagerLicenseApiSchema` | `src/models/xamz-target-aws-license-manager-license-api.ts` |

### deleteLicense

- **Signature**: `deleteLicense(request: LicenseApi.DeleteLicenseRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseApi.DeleteLicenseError>`
- **Wire**: `POST /#DeleteLicense`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseApi.DeleteLicenseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error308"` [308] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseApi.DeleteLicenseRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteLicense` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteLicense` | `xAmzTargetDeleteLicenseSchema` | `src/models/xamz-target-delete-license.ts` |

### getLicense

- **Signature**: `getLicense(request: LicenseApi.GetLicenseRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseApi.GetLicenseError>`
- **Wire**: `POST /#GetLicense`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseApi.GetLicenseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseApi.GetLicenseRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLicense` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLicense` | `xAmzTargetGetLicenseSchema` | `src/models/xamz-target-get-license.ts` |

### listLicenses

- **Signature**: `listLicenses(request: LicenseApi.ListLicensesRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseApi.ListLicensesError>`
- **Wire**: `POST /#ListLicenses`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseApi.ListLicensesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseApi.ListLicensesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLicenses` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLicenses` | `xAmzTargetListLicensesSchema` | `src/models/xamz-target-list-licenses.ts` |

