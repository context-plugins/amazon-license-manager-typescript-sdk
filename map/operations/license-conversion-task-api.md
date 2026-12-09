<!-- Generated file — do not edit; regenerated with the SDK. -->

# LicenseConversionTaskApi — operations

Accessor: `client.licenseConversionTaskApi` · Source: `src/resources/license-conversion-task-api.ts` · 3 operations · Request and error types: namespace `LicenseConversionTaskApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-license-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLicenseConversionTaskForResource

- **Signature**: `createLicenseConversionTaskForResource(request: LicenseConversionTaskApi.CreateLicenseConversionTaskForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseConversionTaskApi.CreateLicenseConversionTaskForResourceError>`
- **Wire**: `POST /#CreateLicenseConversionTaskForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseConversionTaskApi.CreateLicenseConversionTaskForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseConversionTaskApi.CreateLicenseConversionTaskForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsLicenseManagerLicenseConversionTaskApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsLicenseManagerLicenseConversionTaskApi` | `xAmzTargetAwsLicenseManagerLicenseConversionTaskApiSchema` | `src/models/xamz-target-aws-license-manager-license-conversion-task-api.ts` |

### getLicenseConversionTask

- **Signature**: `getLicenseConversionTask(request: LicenseConversionTaskApi.GetLicenseConversionTaskRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseConversionTaskApi.GetLicenseConversionTaskError>`
- **Wire**: `POST /#GetLicenseConversionTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseConversionTaskApi.GetLicenseConversionTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseConversionTaskApi.GetLicenseConversionTaskRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLicenseConversionTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLicenseConversionTask` | `xAmzTargetGetLicenseConversionTaskSchema` | `src/models/xamz-target-get-license-conversion-task.ts` |

### listLicenseConversionTasks

- **Signature**: `listLicenseConversionTasks(request: LicenseConversionTaskApi.ListLicenseConversionTasksRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseConversionTaskApi.ListLicenseConversionTasksError>`
- **Wire**: `POST /#ListLicenseConversionTasks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseConversionTaskApi.ListLicenseConversionTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseConversionTaskApi.ListLicenseConversionTasksRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLicenseConversionTasks` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLicenseConversionTasks` | `xAmzTargetListLicenseConversionTasksSchema` | `src/models/xamz-target-list-license-conversion-tasks.ts` |

