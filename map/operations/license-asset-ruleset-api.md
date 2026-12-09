<!-- Generated file — do not edit; regenerated with the SDK. -->

# LicenseAssetRulesetApi — operations

Accessor: `client.licenseAssetRulesetApi` · Source: `src/resources/license-asset-ruleset-api.ts` · 5 operations · Request and error types: namespace `LicenseAssetRulesetApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-license-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLicenseAssetRuleset

- **Signature**: `createLicenseAssetRuleset(request: LicenseAssetRulesetApi.CreateLicenseAssetRulesetRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseAssetRulesetApi.CreateLicenseAssetRulesetError>`
- **Wire**: `POST /#CreateLicenseAssetRuleset`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseAssetRulesetApi.CreateLicenseAssetRulesetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseAssetRulesetApi.CreateLicenseAssetRulesetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsLicenseManagerLicenseAssetRulesetApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsLicenseManagerLicenseAssetRulesetApi` | `xAmzTargetAwsLicenseManagerLicenseAssetRulesetApiSchema` | `src/models/xamz-target-aws-license-manager-license-asset-ruleset-api.ts` |

### deleteLicenseAssetRuleset

- **Signature**: `deleteLicenseAssetRuleset(request: LicenseAssetRulesetApi.DeleteLicenseAssetRulesetRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseAssetRulesetApi.DeleteLicenseAssetRulesetError>`
- **Wire**: `POST /#DeleteLicenseAssetRuleset`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseAssetRulesetApi.DeleteLicenseAssetRulesetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseAssetRulesetApi.DeleteLicenseAssetRulesetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteLicenseAssetRuleset` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteLicenseAssetRuleset` | `xAmzTargetDeleteLicenseAssetRulesetSchema` | `src/models/xamz-target-delete-license-asset-ruleset.ts` |

### getLicenseAssetRuleset

- **Signature**: `getLicenseAssetRuleset(request: LicenseAssetRulesetApi.GetLicenseAssetRulesetRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseAssetRulesetApi.GetLicenseAssetRulesetError>`
- **Wire**: `POST /#GetLicenseAssetRuleset`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseAssetRulesetApi.GetLicenseAssetRulesetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseAssetRulesetApi.GetLicenseAssetRulesetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLicenseAssetRuleset` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLicenseAssetRuleset` | `xAmzTargetGetLicenseAssetRulesetSchema` | `src/models/xamz-target-get-license-asset-ruleset.ts` |

### listLicenseAssetRulesets

- **Signature**: `listLicenseAssetRulesets(request: LicenseAssetRulesetApi.ListLicenseAssetRulesetsRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseAssetRulesetApi.ListLicenseAssetRulesetsError>`
- **Wire**: `POST /#ListLicenseAssetRulesets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseAssetRulesetApi.ListLicenseAssetRulesetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseAssetRulesetApi.ListLicenseAssetRulesetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLicenseAssetRulesets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLicenseAssetRulesets` | `xAmzTargetListLicenseAssetRulesetsSchema` | `src/models/xamz-target-list-license-asset-rulesets.ts` |

### updateLicenseAssetRuleset

- **Signature**: `updateLicenseAssetRuleset(request: LicenseAssetRulesetApi.UpdateLicenseAssetRulesetRequestParams, options?: RequestOptions): ApiPromise<undefined, LicenseAssetRulesetApi.UpdateLicenseAssetRulesetError>`
- **Wire**: `POST /#UpdateLicenseAssetRuleset`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `LicenseAssetRulesetApi.UpdateLicenseAssetRulesetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error400"` [400] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseAssetRulesetApi.UpdateLicenseAssetRulesetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateLicenseAssetRuleset` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateLicenseAssetRuleset` | `xAmzTargetUpdateLicenseAssetRulesetSchema` | `src/models/xamz-target-update-license-asset-ruleset.ts` |

