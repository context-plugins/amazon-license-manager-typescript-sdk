<!-- Generated file — do not edit; regenerated with the SDK. -->

# LicenseManagerReportGenerator — operations

Accessor: `client.licenseManagerReportGenerator` · Source: `src/resources/license-manager-report-generator.ts` · 5 operations · Request and error types: namespace `LicenseManagerReportGenerator`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-license-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLicenseManagerReportGenerator

- **Signature**: `createLicenseManagerReportGenerator(request: LicenseManagerReportGenerator.CreateLicenseManagerReportGeneratorRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseManagerReportGenerator.CreateLicenseManagerReportGeneratorError>`
- **Wire**: `POST /#CreateLicenseManagerReportGenerator`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseManagerReportGenerator.CreateLicenseManagerReportGeneratorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseManagerReportGenerator.CreateLicenseManagerReportGeneratorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApi` | `xAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApiSchema` | `src/models/xamz-target-aws-license-manager-license-manager-report-generator-api.ts` |

### deleteLicenseManagerReportGenerator

- **Signature**: `deleteLicenseManagerReportGenerator(request: LicenseManagerReportGenerator.DeleteLicenseManagerReportGeneratorRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseManagerReportGenerator.DeleteLicenseManagerReportGeneratorError>`
- **Wire**: `POST /#DeleteLicenseManagerReportGenerator`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseManagerReportGenerator.DeleteLicenseManagerReportGeneratorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseManagerReportGenerator.DeleteLicenseManagerReportGeneratorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteLicenseManagerReportGenerator` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteLicenseManagerReportGenerator` | `xAmzTargetDeleteLicenseManagerReportGeneratorSchema` | `src/models/xamz-target-delete-license-manager-report-generator.ts` |

### getLicenseManagerReportGenerator

- **Signature**: `getLicenseManagerReportGenerator(request: LicenseManagerReportGenerator.GetLicenseManagerReportGeneratorRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseManagerReportGenerator.GetLicenseManagerReportGeneratorError>`
- **Wire**: `POST /#GetLicenseManagerReportGenerator`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseManagerReportGenerator.GetLicenseManagerReportGeneratorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseManagerReportGenerator.GetLicenseManagerReportGeneratorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLicenseManagerReportGenerator` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLicenseManagerReportGenerator` | `xAmzTargetGetLicenseManagerReportGeneratorSchema` | `src/models/xamz-target-get-license-manager-report-generator.ts` |

### listLicenseManagerReportGenerators

- **Signature**: `listLicenseManagerReportGenerators(request: LicenseManagerReportGenerator.ListLicenseManagerReportGeneratorsRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseManagerReportGenerator.ListLicenseManagerReportGeneratorsError>`
- **Wire**: `POST /#ListLicenseManagerReportGenerators`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseManagerReportGenerator.ListLicenseManagerReportGeneratorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseManagerReportGenerator.ListLicenseManagerReportGeneratorsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLicenseManagerReportGenerators` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLicenseManagerReportGenerators` | `xAmzTargetListLicenseManagerReportGeneratorsSchema` | `src/models/xamz-target-list-license-manager-report-generators.ts` |

### updateLicenseManagerReportGenerator

- **Signature**: `updateLicenseManagerReportGenerator(request: LicenseManagerReportGenerator.UpdateLicenseManagerReportGeneratorRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseManagerReportGenerator.UpdateLicenseManagerReportGeneratorError>`
- **Wire**: `POST /#UpdateLicenseManagerReportGenerator`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseManagerReportGenerator.UpdateLicenseManagerReportGeneratorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseManagerReportGenerator.UpdateLicenseManagerReportGeneratorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateLicenseManagerReportGenerator` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateLicenseManagerReportGenerator` | `xAmzTargetUpdateLicenseManagerReportGeneratorSchema` | `src/models/xamz-target-update-license-manager-report-generator.ts` |

