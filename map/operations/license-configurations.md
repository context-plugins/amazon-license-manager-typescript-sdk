<!-- Generated file — do not edit; regenerated with the SDK. -->

# LicenseConfigurations — operations

Accessor: `client.licenseConfigurations` · Source: `src/resources/license-configurations.ts` · 6 operations · Request and error types: namespace `LicenseConfigurations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-license-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLicenseConfiguration

- **Signature**: `createLicenseConfiguration(request: LicenseConfigurations.CreateLicenseConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseConfigurations.CreateLicenseConfigurationError>`
- **Wire**: `POST /#CreateLicenseConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseConfigurations.CreateLicenseConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseConfigurations.CreateLicenseConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsLicenseManagerLicenseConfigurationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsLicenseManagerLicenseConfigurationsApi` | `xAmzTargetAwsLicenseManagerLicenseConfigurationsApiSchema` | `src/models/xamz-target-aws-license-manager-license-configurations-api.ts` |

### deleteLicenseConfiguration

- **Signature**: `deleteLicenseConfiguration(request: LicenseConfigurations.DeleteLicenseConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseConfigurations.DeleteLicenseConfigurationError>`
- **Wire**: `POST /#DeleteLicenseConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseConfigurations.DeleteLicenseConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseConfigurations.DeleteLicenseConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteLicenseConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteLicenseConfiguration` | `xAmzTargetDeleteLicenseConfigurationSchema` | `src/models/xamz-target-delete-license-configuration.ts` |

### getLicenseConfiguration

- **Signature**: `getLicenseConfiguration(request: LicenseConfigurations.GetLicenseConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseConfigurations.GetLicenseConfigurationError>`
- **Wire**: `POST /#GetLicenseConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseConfigurations.GetLicenseConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseConfigurations.GetLicenseConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLicenseConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLicenseConfiguration` | `xAmzTargetGetLicenseConfigurationSchema` | `src/models/xamz-target-get-license-configuration.ts` |

### listLicenseConfigurations

- **Signature**: `listLicenseConfigurations(request: LicenseConfigurations.ListLicenseConfigurationsRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseConfigurations.ListLicenseConfigurationsError>`
- **Wire**: `POST /#ListLicenseConfigurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseConfigurations.ListLicenseConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseConfigurations.ListLicenseConfigurationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLicenseConfigurations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLicenseConfigurations` | `xAmzTargetListLicenseConfigurationsSchema` | `src/models/xamz-target-list-license-configurations.ts` |

### listLicenseConfigurationsForOrganization

- **Signature**: `listLicenseConfigurationsForOrganization(request: LicenseConfigurations.ListLicenseConfigurationsForOrganizationRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseConfigurations.ListLicenseConfigurationsForOrganizationError>`
- **Wire**: `POST /#ListLicenseConfigurationsForOrganization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseConfigurations.ListLicenseConfigurationsForOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseConfigurations.ListLicenseConfigurationsForOrganizationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLicenseConfigurationsForOrganization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLicenseConfigurationsForOrganization` | `xAmzTargetListLicenseConfigurationsForOrganizationSchema` | `src/models/xamz-target-list-license-configurations-for-organization.ts` |

### updateLicenseConfiguration

- **Signature**: `updateLicenseConfiguration(request: LicenseConfigurations.UpdateLicenseConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseConfigurations.UpdateLicenseConfigurationError>`
- **Wire**: `POST /#UpdateLicenseConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseConfigurations.UpdateLicenseConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseConfigurations.UpdateLicenseConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateLicenseConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateLicenseConfiguration` | `xAmzTargetUpdateLicenseConfigurationSchema` | `src/models/xamz-target-update-license-configuration.ts` |

