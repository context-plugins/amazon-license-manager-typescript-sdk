<!-- Generated file — do not edit; regenerated with the SDK. -->

# Token — operations

Accessor: `client.token` · Source: `src/resources/token.ts` · 3 operations · Request and error types: namespace `Token`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-license-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createToken

- **Signature**: `createToken(request: Token.CreateTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, Token.CreateTokenError>`
- **Wire**: `POST /#CreateToken`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Token.CreateTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error429"` [429] no body · `"error308"` [308] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Token.CreateTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsLicenseManagerTokenApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsLicenseManagerTokenApi` | `xAmzTargetAwsLicenseManagerTokenApiSchema` | `src/models/xamz-target-aws-license-manager-token-api.ts` |

### deleteToken

- **Signature**: `deleteToken(request: Token.DeleteTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, Token.DeleteTokenError>`
- **Wire**: `POST /#DeleteToken`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Token.DeleteTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error429"` [429] no body · `"error308"` [308] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Token.DeleteTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteToken` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteToken` | `xAmzTargetDeleteTokenSchema` | `src/models/xamz-target-delete-token.ts` |

### listTokens

- **Signature**: `listTokens(request: Token.ListTokensRequestParams, options?: RequestOptions): ApiPromise<undefined, Token.ListTokensError>`
- **Wire**: `POST /#ListTokens`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonLicenseManagerError` with `kind: "api"`, an instance of `Token.ListTokensError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error403"` [403] no body · `"error429"` [429] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Token.ListTokensRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTokens` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTokens` | `xAmzTargetListTokensSchema` | `src/models/xamz-target-list-tokens.ts` |

