# Reference

> Source: [AmazonLicenseManagerClient](src/client.ts)

## GrantApi

> Source: [GrantApi](src/resources/grant-api.ts)

<details>
<summary><code>acceptGrant(request: GrantApi.AcceptGrantRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GrantApi.AcceptGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts the specified grant.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.grantApi.acceptGrant({ xAmzTarget: XAmzTarget.AwsLicenseManagerAcceptGrant });
} catch (err) {
  // TODO: Handle 'err' of type GrantApi.AcceptGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.grantApi
  .acceptGrant({ xAmzTarget: XAmzTarget.AwsLicenseManagerAcceptGrant })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.grantApi.acceptGrant(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GrantApi.AcceptGrantError](src/resources/grant-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.grantApi.acceptGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GrantApi.AcceptGrantError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createGrant(request: GrantApi.CreateGrantRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GrantApi.CreateGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a grant for the specified license. A grant shares the use of license entitlements with a specific Amazon Web Services account, an organization, or an organizational unit (OU). For more information, see Granted licenses in License Manager in the License Manager User Guide. Set the type of grant with the GrantType field: BuyerGrant - The default grant type, created by the seller when a customer subscribes to a product. The seller creates a license for the subscription and a buyer grant for the customer. With a buyer grant, the customer can use, consume, and distribute the license, according to the permissions the seller sets in the product contract. DelegateGrant - A delegate grant gives the grantee read-only visibility into the licenses and grants that you have distributed to buyers for a product. The grantee can monitor that activity on your behalf, and can also listen for the related Amazon EventBridge events. A delegate grant conveys no entitlement to use the licenses, and its only allowed operation is ListReceivedLicenses. You must create the delegate grant, and its license, from the same Amazon Web Services account that you used to create those buyer licenses and grants

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.grantApi.createGrant({ xAmzTarget: XAmzTargetCreateGrant.AwsLicenseManagerCreateGrant });
} catch (err) {
  // TODO: Handle 'err' of type GrantApi.CreateGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.grantApi
  .createGrant({ xAmzTarget: XAmzTargetCreateGrant.AwsLicenseManagerCreateGrant })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateGrant](src/models/xamz-target-create-grant.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.grantApi.createGrant(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GrantApi.CreateGrantError](src/resources/grant-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.grantApi.createGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GrantApi.CreateGrantError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGrant(request: GrantApi.DeleteGrantRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GrantApi.DeleteGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified grant.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.grantApi.deleteGrant({ xAmzTarget: XAmzTargetDeleteGrant.AwsLicenseManagerDeleteGrant });
} catch (err) {
  // TODO: Handle 'err' of type GrantApi.DeleteGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.grantApi
  .deleteGrant({ xAmzTarget: XAmzTargetDeleteGrant.AwsLicenseManagerDeleteGrant })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteGrant](src/models/xamz-target-delete-grant.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.grantApi.deleteGrant(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GrantApi.DeleteGrantError](src/resources/grant-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.grantApi.deleteGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GrantApi.DeleteGrantError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGrant(request: GrantApi.GetGrantRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GrantApi.GetGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets detailed information about the specified grant.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.grantApi.getGrant({ xAmzTarget: XAmzTargetGetGrant.AwsLicenseManagerGetGrant });
} catch (err) {
  // TODO: Handle 'err' of type GrantApi.GetGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.grantApi
  .getGrant({ xAmzTarget: XAmzTargetGetGrant.AwsLicenseManagerGetGrant })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetGrant](src/models/xamz-target-get-grant.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.grantApi.getGrant(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GrantApi.GetGrantError](src/resources/grant-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.grantApi.getGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GrantApi.GetGrantError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rejectGrant(request: GrantApi.RejectGrantRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GrantApi.RejectGrantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Rejects the specified grant.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.grantApi.rejectGrant({ xAmzTarget: XAmzTargetRejectGrant.AwsLicenseManagerRejectGrant });
} catch (err) {
  // TODO: Handle 'err' of type GrantApi.RejectGrantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.grantApi
  .rejectGrant({ xAmzTarget: XAmzTargetRejectGrant.AwsLicenseManagerRejectGrant })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRejectGrant](src/models/xamz-target-reject-grant.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.grantApi.rejectGrant(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GrantApi.RejectGrantError](src/resources/grant-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.grantApi.rejectGrant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GrantApi.RejectGrantError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## IdentityProviderApi

> Source: [IdentityProviderApi](src/resources/identity-provider-api.ts)

<details>
<summary><code>deregisterIdentityProvider(request?: IdentityProviderApi.DeregisterIdentityProviderRequest, options?: RequestOptions): ApiPromise&lt;DeregisterIdentityProviderResponse, IdentityProviderApi.DeregisterIdentityProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deregisters the Active Directory identity provider from License Manager user-based subscriptions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.identityProviderApi.deregisterIdentityProvider();
  // TODO: Handle 'response' of type DeregisterIdentityProviderResponse
} catch (err) {
  // TODO: Handle 'err' of type IdentityProviderApi.DeregisterIdentityProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.identityProviderApi.deregisterIdentityProvider().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeregisterIdentityProviderResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[IdentityProviderDeregisterIdentityProviderRequest](src/models/identity-provider-deregister-identity-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.identityProviderApi.deregisterIdentityProvider(request)`

- **OnSuccess**: <code>[DeregisterIdentityProviderResponse](src/models/deregister-identity-provider-response.ts)</code>
- **OnError**: throws <code>[IdentityProviderApi.DeregisterIdentityProviderError](src/resources/identity-provider-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.identityProviderApi.deregisterIdentityProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeregisterIdentityProviderResponse, IdentityProviderApi.DeregisterIdentityProviderError&gt;</code>, with `result.value` of type <code>[DeregisterIdentityProviderResponse](src/models/deregister-identity-provider-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIdentityProviders(request?: IdentityProviderApi.ListIdentityProvidersRequest, options?: RequestOptions): ApiPromise&lt;ListIdentityProvidersResponse, IdentityProviderApi.ListIdentityProvidersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Active Directory identity providers for user-based subscriptions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.identityProviderApi.listIdentityProviders();
  // TODO: Handle 'response' of type ListIdentityProvidersResponse
} catch (err) {
  // TODO: Handle 'err' of type IdentityProviderApi.ListIdentityProvidersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.identityProviderApi.listIdentityProviders().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListIdentityProvidersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[IdentityProviderListIdentityProvidersRequest](src/models/identity-provider-list-identity-providers-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.identityProviderApi.listIdentityProviders(request)`

- **OnSuccess**: <code>[ListIdentityProvidersResponse](src/models/list-identity-providers-response.ts)</code>
- **OnError**: throws <code>[IdentityProviderApi.ListIdentityProvidersError](src/resources/identity-provider-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.identityProviderApi.listIdentityProviders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListIdentityProvidersResponse, IdentityProviderApi.ListIdentityProvidersError&gt;</code>, with `result.value` of type <code>[ListIdentityProvidersResponse](src/models/list-identity-providers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerIdentityProvider(request?: IdentityProviderApi.RegisterIdentityProviderRequest, options?: RequestOptions): ApiPromise&lt;RegisterIdentityProviderResponse, IdentityProviderApi.RegisterIdentityProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers an identity provider for user-based subscriptions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.identityProviderApi.registerIdentityProvider();
  // TODO: Handle 'response' of type RegisterIdentityProviderResponse
} catch (err) {
  // TODO: Handle 'err' of type IdentityProviderApi.RegisterIdentityProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.identityProviderApi.registerIdentityProvider().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RegisterIdentityProviderResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[IdentityProviderRegisterIdentityProviderRequest](src/models/identity-provider-register-identity-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.identityProviderApi.registerIdentityProvider(request)`

- **OnSuccess**: <code>[RegisterIdentityProviderResponse](src/models/register-identity-provider-response.ts)</code>
- **OnError**: throws <code>[IdentityProviderApi.RegisterIdentityProviderError](src/resources/identity-provider-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.identityProviderApi.registerIdentityProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RegisterIdentityProviderResponse, IdentityProviderApi.RegisterIdentityProviderError&gt;</code>, with `result.value` of type <code>[RegisterIdentityProviderResponse](src/models/register-identity-provider-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIdentityProviderSettings(request?: IdentityProviderApi.UpdateIdentityProviderSettingsRequest, options?: RequestOptions): ApiPromise&lt;UpdateIdentityProviderSettingsResponse, IdentityProviderApi.UpdateIdentityProviderSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates additional product configuration settings for the registered identity provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.identityProviderApi.updateIdentityProviderSettings();
  // TODO: Handle 'response' of type UpdateIdentityProviderSettingsResponse
} catch (err) {
  // TODO: Handle 'err' of type IdentityProviderApi.UpdateIdentityProviderSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.identityProviderApi.updateIdentityProviderSettings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateIdentityProviderSettingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[IdentityProviderUpdateIdentityProviderSettingsRequest](src/models/identity-provider-update-identity-provider-settings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.identityProviderApi.updateIdentityProviderSettings(request)`

- **OnSuccess**: <code>[UpdateIdentityProviderSettingsResponse](src/models/update-identity-provider-settings-response.ts)</code>
- **OnError**: throws <code>[IdentityProviderApi.UpdateIdentityProviderSettingsError](src/resources/identity-provider-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.identityProviderApi.updateIdentityProviderSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateIdentityProviderSettingsResponse, IdentityProviderApi.UpdateIdentityProviderSettingsError&gt;</code>, with `result.value` of type <code>[UpdateIdentityProviderSettingsResponse](src/models/update-identity-provider-settings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LicenseApi

> Source: [LicenseApi](src/resources/license-api.ts)

<details>
<summary><code>createLicense(request: LicenseApi.CreateLicenseRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseApi.CreateLicenseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a license.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseApi.createLicense({
    xAmzTarget: XAmzTargetAwsLicenseManagerLicenseApi.AwsLicenseManagerCreateLicense,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseApi.CreateLicenseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseApi
  .createLicense({ xAmzTarget: XAmzTargetAwsLicenseManagerLicenseApi.AwsLicenseManagerCreateLicense })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsLicenseManagerLicenseApi](src/models/xamz-target-aws-license-manager-license-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseApi.createLicense(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseApi.CreateLicenseError](src/resources/license-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseApi.createLicense(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseApi.CreateLicenseError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLicense(request: LicenseApi.DeleteLicenseRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseApi.DeleteLicenseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified license.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseApi.deleteLicense({
    xAmzTarget: XAmzTargetDeleteLicense.AwsLicenseManagerDeleteLicense,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseApi.DeleteLicenseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseApi
  .deleteLicense({ xAmzTarget: XAmzTargetDeleteLicense.AwsLicenseManagerDeleteLicense })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteLicense](src/models/xamz-target-delete-license.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseApi.deleteLicense(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseApi.DeleteLicenseError](src/resources/license-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseApi.deleteLicense(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseApi.DeleteLicenseError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLicense(request: LicenseApi.GetLicenseRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseApi.GetLicenseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets detailed information about the specified license.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseApi.getLicense({ xAmzTarget: XAmzTargetGetLicense.AwsLicenseManagerGetLicense });
} catch (err) {
  // TODO: Handle 'err' of type LicenseApi.GetLicenseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseApi
  .getLicense({ xAmzTarget: XAmzTargetGetLicense.AwsLicenseManagerGetLicense })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLicense](src/models/xamz-target-get-license.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseApi.getLicense(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseApi.GetLicenseError](src/resources/license-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseApi.getLicense(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseApi.GetLicenseError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLicenses(request: LicenseApi.ListLicensesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseApi.ListLicensesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the licenses for your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseApi.listLicenses({ xAmzTarget: XAmzTargetListLicenses.AwsLicenseManagerListLicenses });
} catch (err) {
  // TODO: Handle 'err' of type LicenseApi.ListLicensesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseApi
  .listLicenses({ xAmzTarget: XAmzTargetListLicenses.AwsLicenseManagerListLicenses })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLicenses](src/models/xamz-target-list-licenses.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseApi.listLicenses(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseApi.ListLicensesError](src/resources/license-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseApi.listLicenses(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseApi.ListLicensesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LicenseAssetGroupApi

> Source: [LicenseAssetGroupApi](src/resources/license-asset-group-api.ts)

<details>
<summary><code>createLicenseAssetGroup(request: LicenseAssetGroupApi.CreateLicenseAssetGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseAssetGroupApi.CreateLicenseAssetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a license asset group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseAssetGroupApi.createLicenseAssetGroup({
    xAmzTarget: XAmzTargetAwsLicenseManagerLicenseAssetGroupApi.AwsLicenseManagerCreateLicenseAssetGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseAssetGroupApi.CreateLicenseAssetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseAssetGroupApi
  .createLicenseAssetGroup({
    xAmzTarget: XAmzTargetAwsLicenseManagerLicenseAssetGroupApi.AwsLicenseManagerCreateLicenseAssetGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsLicenseManagerLicenseAssetGroupApi](src/models/xamz-target-aws-license-manager-license-asset-group-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseAssetGroupApi.createLicenseAssetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseAssetGroupApi.CreateLicenseAssetGroupError](src/resources/license-asset-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseAssetGroupApi.createLicenseAssetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseAssetGroupApi.CreateLicenseAssetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLicenseAssetGroup(request: LicenseAssetGroupApi.DeleteLicenseAssetGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseAssetGroupApi.DeleteLicenseAssetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a license asset group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseAssetGroupApi.deleteLicenseAssetGroup({
    xAmzTarget: XAmzTargetDeleteLicenseAssetGroup.AwsLicenseManagerDeleteLicenseAssetGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseAssetGroupApi.DeleteLicenseAssetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseAssetGroupApi
  .deleteLicenseAssetGroup({
    xAmzTarget: XAmzTargetDeleteLicenseAssetGroup.AwsLicenseManagerDeleteLicenseAssetGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteLicenseAssetGroup](src/models/xamz-target-delete-license-asset-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseAssetGroupApi.deleteLicenseAssetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseAssetGroupApi.DeleteLicenseAssetGroupError](src/resources/license-asset-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseAssetGroupApi.deleteLicenseAssetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseAssetGroupApi.DeleteLicenseAssetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLicenseAssetGroup(request: LicenseAssetGroupApi.GetLicenseAssetGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseAssetGroupApi.GetLicenseAssetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a license asset group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseAssetGroupApi.getLicenseAssetGroup({
    xAmzTarget: XAmzTargetGetLicenseAssetGroup.AwsLicenseManagerGetLicenseAssetGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseAssetGroupApi.GetLicenseAssetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseAssetGroupApi
  .getLicenseAssetGroup({ xAmzTarget: XAmzTargetGetLicenseAssetGroup.AwsLicenseManagerGetLicenseAssetGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLicenseAssetGroup](src/models/xamz-target-get-license-asset-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseAssetGroupApi.getLicenseAssetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseAssetGroupApi.GetLicenseAssetGroupError](src/resources/license-asset-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseAssetGroupApi.getLicenseAssetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseAssetGroupApi.GetLicenseAssetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLicenseAssetGroups(request: LicenseAssetGroupApi.ListLicenseAssetGroupsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseAssetGroupApi.ListLicenseAssetGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists license asset groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseAssetGroupApi.listLicenseAssetGroups({
    xAmzTarget: XAmzTargetListLicenseAssetGroups.AwsLicenseManagerListLicenseAssetGroups,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseAssetGroupApi.ListLicenseAssetGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseAssetGroupApi
  .listLicenseAssetGroups({
    xAmzTarget: XAmzTargetListLicenseAssetGroups.AwsLicenseManagerListLicenseAssetGroups,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLicenseAssetGroups](src/models/xamz-target-list-license-asset-groups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseAssetGroupApi.listLicenseAssetGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseAssetGroupApi.ListLicenseAssetGroupsError](src/resources/license-asset-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseAssetGroupApi.listLicenseAssetGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseAssetGroupApi.ListLicenseAssetGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLicenseAssetGroup(request: LicenseAssetGroupApi.UpdateLicenseAssetGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseAssetGroupApi.UpdateLicenseAssetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a license asset group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseAssetGroupApi.updateLicenseAssetGroup({
    xAmzTarget: XAmzTargetUpdateLicenseAssetGroup.AwsLicenseManagerUpdateLicenseAssetGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseAssetGroupApi.UpdateLicenseAssetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseAssetGroupApi
  .updateLicenseAssetGroup({
    xAmzTarget: XAmzTargetUpdateLicenseAssetGroup.AwsLicenseManagerUpdateLicenseAssetGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateLicenseAssetGroup](src/models/xamz-target-update-license-asset-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseAssetGroupApi.updateLicenseAssetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseAssetGroupApi.UpdateLicenseAssetGroupError](src/resources/license-asset-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseAssetGroupApi.updateLicenseAssetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseAssetGroupApi.UpdateLicenseAssetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LicenseAssetRulesetApi

> Source: [LicenseAssetRulesetApi](src/resources/license-asset-ruleset-api.ts)

<details>
<summary><code>createLicenseAssetRuleset(request: LicenseAssetRulesetApi.CreateLicenseAssetRulesetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseAssetRulesetApi.CreateLicenseAssetRulesetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a license asset ruleset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseAssetRulesetApi.createLicenseAssetRuleset({
    xAmzTarget: XAmzTargetAwsLicenseManagerLicenseAssetRulesetApi.AwsLicenseManagerCreateLicenseAssetRuleset,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseAssetRulesetApi.CreateLicenseAssetRulesetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseAssetRulesetApi
  .createLicenseAssetRuleset({
    xAmzTarget: XAmzTargetAwsLicenseManagerLicenseAssetRulesetApi.AwsLicenseManagerCreateLicenseAssetRuleset,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsLicenseManagerLicenseAssetRulesetApi](src/models/xamz-target-aws-license-manager-license-asset-ruleset-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseAssetRulesetApi.createLicenseAssetRuleset(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseAssetRulesetApi.CreateLicenseAssetRulesetError](src/resources/license-asset-ruleset-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseAssetRulesetApi.createLicenseAssetRuleset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseAssetRulesetApi.CreateLicenseAssetRulesetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLicenseAssetRuleset(request: LicenseAssetRulesetApi.DeleteLicenseAssetRulesetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseAssetRulesetApi.DeleteLicenseAssetRulesetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a license asset ruleset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseAssetRulesetApi.deleteLicenseAssetRuleset({
    xAmzTarget: XAmzTargetDeleteLicenseAssetRuleset.AwsLicenseManagerDeleteLicenseAssetRuleset,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseAssetRulesetApi.DeleteLicenseAssetRulesetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseAssetRulesetApi
  .deleteLicenseAssetRuleset({
    xAmzTarget: XAmzTargetDeleteLicenseAssetRuleset.AwsLicenseManagerDeleteLicenseAssetRuleset,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteLicenseAssetRuleset](src/models/xamz-target-delete-license-asset-ruleset.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseAssetRulesetApi.deleteLicenseAssetRuleset(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseAssetRulesetApi.DeleteLicenseAssetRulesetError](src/resources/license-asset-ruleset-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseAssetRulesetApi.deleteLicenseAssetRuleset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseAssetRulesetApi.DeleteLicenseAssetRulesetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLicenseAssetRuleset(request: LicenseAssetRulesetApi.GetLicenseAssetRulesetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseAssetRulesetApi.GetLicenseAssetRulesetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a license asset ruleset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseAssetRulesetApi.getLicenseAssetRuleset({
    xAmzTarget: XAmzTargetGetLicenseAssetRuleset.AwsLicenseManagerGetLicenseAssetRuleset,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseAssetRulesetApi.GetLicenseAssetRulesetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseAssetRulesetApi
  .getLicenseAssetRuleset({
    xAmzTarget: XAmzTargetGetLicenseAssetRuleset.AwsLicenseManagerGetLicenseAssetRuleset,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLicenseAssetRuleset](src/models/xamz-target-get-license-asset-ruleset.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseAssetRulesetApi.getLicenseAssetRuleset(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseAssetRulesetApi.GetLicenseAssetRulesetError](src/resources/license-asset-ruleset-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseAssetRulesetApi.getLicenseAssetRuleset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseAssetRulesetApi.GetLicenseAssetRulesetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLicenseAssetRulesets(request: LicenseAssetRulesetApi.ListLicenseAssetRulesetsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseAssetRulesetApi.ListLicenseAssetRulesetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists license asset rulesets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseAssetRulesetApi.listLicenseAssetRulesets({
    xAmzTarget: XAmzTargetListLicenseAssetRulesets.AwsLicenseManagerListLicenseAssetRulesets,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseAssetRulesetApi.ListLicenseAssetRulesetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseAssetRulesetApi
  .listLicenseAssetRulesets({
    xAmzTarget: XAmzTargetListLicenseAssetRulesets.AwsLicenseManagerListLicenseAssetRulesets,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLicenseAssetRulesets](src/models/xamz-target-list-license-asset-rulesets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseAssetRulesetApi.listLicenseAssetRulesets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseAssetRulesetApi.ListLicenseAssetRulesetsError](src/resources/license-asset-ruleset-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseAssetRulesetApi.listLicenseAssetRulesets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseAssetRulesetApi.ListLicenseAssetRulesetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLicenseAssetRuleset(request: LicenseAssetRulesetApi.UpdateLicenseAssetRulesetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseAssetRulesetApi.UpdateLicenseAssetRulesetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a license asset ruleset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseAssetRulesetApi.updateLicenseAssetRuleset({
    xAmzTarget: XAmzTargetUpdateLicenseAssetRuleset.AwsLicenseManagerUpdateLicenseAssetRuleset,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseAssetRulesetApi.UpdateLicenseAssetRulesetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseAssetRulesetApi
  .updateLicenseAssetRuleset({
    xAmzTarget: XAmzTargetUpdateLicenseAssetRuleset.AwsLicenseManagerUpdateLicenseAssetRuleset,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateLicenseAssetRuleset](src/models/xamz-target-update-license-asset-ruleset.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseAssetRulesetApi.updateLicenseAssetRuleset(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseAssetRulesetApi.UpdateLicenseAssetRulesetError](src/resources/license-asset-ruleset-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseAssetRulesetApi.updateLicenseAssetRuleset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseAssetRulesetApi.UpdateLicenseAssetRulesetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LicenseConfigurations

> Source: [LicenseConfigurations](src/resources/license-configurations.ts)

<details>
<summary><code>createLicenseConfiguration(request: LicenseConfigurations.CreateLicenseConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseConfigurations.CreateLicenseConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a license configuration. A license configuration is an abstraction of a customer license agreement that can be consumed and enforced by License Manager. Components include specifications for the license type (licensing by instance, socket, CPU, or vCPU), allowed tenancy (shared tenancy, Dedicated Instance, Dedicated Host, or all of these), license affinity to host (how long a license must be associated with a host), and the number of licenses purchased and used.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseConfigurations.createLicenseConfiguration({
    xAmzTarget:
      XAmzTargetAwsLicenseManagerLicenseConfigurationsApi.AwsLicenseManagerCreateLicenseConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseConfigurations.CreateLicenseConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseConfigurations
  .createLicenseConfiguration({
    xAmzTarget:
      XAmzTargetAwsLicenseManagerLicenseConfigurationsApi.AwsLicenseManagerCreateLicenseConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsLicenseManagerLicenseConfigurationsApi](src/models/xamz-target-aws-license-manager-license-configurations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseConfigurations.createLicenseConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseConfigurations.CreateLicenseConfigurationError](src/resources/license-configurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseConfigurations.createLicenseConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseConfigurations.CreateLicenseConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLicenseConfiguration(request: LicenseConfigurations.DeleteLicenseConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseConfigurations.DeleteLicenseConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified license configuration. You cannot delete a license configuration that is in use.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseConfigurations.deleteLicenseConfiguration({
    xAmzTarget: XAmzTargetDeleteLicenseConfiguration.AwsLicenseManagerDeleteLicenseConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseConfigurations.DeleteLicenseConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseConfigurations
  .deleteLicenseConfiguration({
    xAmzTarget: XAmzTargetDeleteLicenseConfiguration.AwsLicenseManagerDeleteLicenseConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteLicenseConfiguration](src/models/xamz-target-delete-license-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseConfigurations.deleteLicenseConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseConfigurations.DeleteLicenseConfigurationError](src/resources/license-configurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseConfigurations.deleteLicenseConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseConfigurations.DeleteLicenseConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLicenseConfiguration(request: LicenseConfigurations.GetLicenseConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseConfigurations.GetLicenseConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets detailed information about the specified license configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseConfigurations.getLicenseConfiguration({
    xAmzTarget: XAmzTargetGetLicenseConfiguration.AwsLicenseManagerGetLicenseConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseConfigurations.GetLicenseConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseConfigurations
  .getLicenseConfiguration({
    xAmzTarget: XAmzTargetGetLicenseConfiguration.AwsLicenseManagerGetLicenseConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLicenseConfiguration](src/models/xamz-target-get-license-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseConfigurations.getLicenseConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseConfigurations.GetLicenseConfigurationError](src/resources/license-configurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseConfigurations.getLicenseConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseConfigurations.GetLicenseConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLicenseConfigurations(request: LicenseConfigurations.ListLicenseConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseConfigurations.ListLicenseConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the license configurations for your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseConfigurations.listLicenseConfigurations({
    xAmzTarget: XAmzTargetListLicenseConfigurations.AwsLicenseManagerListLicenseConfigurations,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseConfigurations.ListLicenseConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseConfigurations
  .listLicenseConfigurations({
    xAmzTarget: XAmzTargetListLicenseConfigurations.AwsLicenseManagerListLicenseConfigurations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLicenseConfigurations](src/models/xamz-target-list-license-configurations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseConfigurations.listLicenseConfigurations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseConfigurations.ListLicenseConfigurationsError](src/resources/license-configurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseConfigurations.listLicenseConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseConfigurations.ListLicenseConfigurationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLicenseConfigurationsForOrganization(request: LicenseConfigurations.ListLicenseConfigurationsForOrganizationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseConfigurations.ListLicenseConfigurationsForOrganizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists license configurations for an organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseConfigurations.listLicenseConfigurationsForOrganization({
    xAmzTarget:
      XAmzTargetListLicenseConfigurationsForOrganization.AwsLicenseManagerListLicenseConfigurationsForOrganization,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseConfigurations.ListLicenseConfigurationsForOrganizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseConfigurations
  .listLicenseConfigurationsForOrganization({
    xAmzTarget:
      XAmzTargetListLicenseConfigurationsForOrganization.AwsLicenseManagerListLicenseConfigurationsForOrganization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLicenseConfigurationsForOrganization](src/models/xamz-target-list-license-configurations-for-organization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseConfigurations.listLicenseConfigurationsForOrganization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseConfigurations.ListLicenseConfigurationsForOrganizationError](src/resources/license-configurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseConfigurations.listLicenseConfigurationsForOrganization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseConfigurations.ListLicenseConfigurationsForOrganizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLicenseConfiguration(request: LicenseConfigurations.UpdateLicenseConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseConfigurations.UpdateLicenseConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the attributes of an existing license configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseConfigurations.updateLicenseConfiguration({
    xAmzTarget: XAmzTargetUpdateLicenseConfiguration.AwsLicenseManagerUpdateLicenseConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseConfigurations.UpdateLicenseConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseConfigurations
  .updateLicenseConfiguration({
    xAmzTarget: XAmzTargetUpdateLicenseConfiguration.AwsLicenseManagerUpdateLicenseConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateLicenseConfiguration](src/models/xamz-target-update-license-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseConfigurations.updateLicenseConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseConfigurations.UpdateLicenseConfigurationError](src/resources/license-configurations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseConfigurations.updateLicenseConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseConfigurations.UpdateLicenseConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LicenseConversionTaskApi

> Source: [LicenseConversionTaskApi](src/resources/license-conversion-task-api.ts)

<details>
<summary><code>createLicenseConversionTaskForResource(request: LicenseConversionTaskApi.CreateLicenseConversionTaskForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseConversionTaskApi.CreateLicenseConversionTaskForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new license conversion task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseConversionTaskApi.createLicenseConversionTaskForResource({
    xAmzTarget:
      XAmzTargetAwsLicenseManagerLicenseConversionTaskApi.AwsLicenseManagerCreateLicenseConversionTaskForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseConversionTaskApi.CreateLicenseConversionTaskForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseConversionTaskApi
  .createLicenseConversionTaskForResource({
    xAmzTarget:
      XAmzTargetAwsLicenseManagerLicenseConversionTaskApi.AwsLicenseManagerCreateLicenseConversionTaskForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsLicenseManagerLicenseConversionTaskApi](src/models/xamz-target-aws-license-manager-license-conversion-task-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseConversionTaskApi.createLicenseConversionTaskForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseConversionTaskApi.CreateLicenseConversionTaskForResourceError](src/resources/license-conversion-task-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseConversionTaskApi.createLicenseConversionTaskForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseConversionTaskApi.CreateLicenseConversionTaskForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLicenseConversionTask(request: LicenseConversionTaskApi.GetLicenseConversionTaskRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseConversionTaskApi.GetLicenseConversionTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified license type conversion task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseConversionTaskApi.getLicenseConversionTask({
    xAmzTarget: XAmzTargetGetLicenseConversionTask.AwsLicenseManagerGetLicenseConversionTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseConversionTaskApi.GetLicenseConversionTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseConversionTaskApi
  .getLicenseConversionTask({
    xAmzTarget: XAmzTargetGetLicenseConversionTask.AwsLicenseManagerGetLicenseConversionTask,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLicenseConversionTask](src/models/xamz-target-get-license-conversion-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseConversionTaskApi.getLicenseConversionTask(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseConversionTaskApi.GetLicenseConversionTaskError](src/resources/license-conversion-task-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseConversionTaskApi.getLicenseConversionTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseConversionTaskApi.GetLicenseConversionTaskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLicenseConversionTasks(request: LicenseConversionTaskApi.ListLicenseConversionTasksRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseConversionTaskApi.ListLicenseConversionTasksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the license type conversion tasks for your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseConversionTaskApi.listLicenseConversionTasks({
    xAmzTarget: XAmzTargetListLicenseConversionTasks.AwsLicenseManagerListLicenseConversionTasks,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseConversionTaskApi.ListLicenseConversionTasksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseConversionTaskApi
  .listLicenseConversionTasks({
    xAmzTarget: XAmzTargetListLicenseConversionTasks.AwsLicenseManagerListLicenseConversionTasks,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLicenseConversionTasks](src/models/xamz-target-list-license-conversion-tasks.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseConversionTaskApi.listLicenseConversionTasks(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseConversionTaskApi.ListLicenseConversionTasksError](src/resources/license-conversion-task-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseConversionTaskApi.listLicenseConversionTasks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseConversionTaskApi.ListLicenseConversionTasksError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LicenseManagerReportGenerator

> Source: [LicenseManagerReportGenerator](src/resources/license-manager-report-generator.ts)

<details>
<summary><code>createLicenseManagerReportGenerator(request: LicenseManagerReportGenerator.CreateLicenseManagerReportGeneratorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseManagerReportGenerator.CreateLicenseManagerReportGeneratorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a report generator.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseManagerReportGenerator.createLicenseManagerReportGenerator({
    xAmzTarget:
      XAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApi.AwsLicenseManagerCreateLicenseManagerReportGenerator,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseManagerReportGenerator.CreateLicenseManagerReportGeneratorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseManagerReportGenerator
  .createLicenseManagerReportGenerator({
    xAmzTarget:
      XAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApi.AwsLicenseManagerCreateLicenseManagerReportGenerator,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsLicenseManagerLicenseManagerReportGeneratorApi](src/models/xamz-target-aws-license-manager-license-manager-report-generator-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseManagerReportGenerator.createLicenseManagerReportGenerator(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseManagerReportGenerator.CreateLicenseManagerReportGeneratorError](src/resources/license-manager-report-generator.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseManagerReportGenerator.createLicenseManagerReportGenerator(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseManagerReportGenerator.CreateLicenseManagerReportGeneratorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLicenseManagerReportGenerator(request: LicenseManagerReportGenerator.DeleteLicenseManagerReportGeneratorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseManagerReportGenerator.DeleteLicenseManagerReportGeneratorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified report generator. This action deletes the report generator, which stops it from generating future reports. The action cannot be reversed. It has no effect on the previous reports from this generator.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseManagerReportGenerator.deleteLicenseManagerReportGenerator({
    xAmzTarget:
      XAmzTargetDeleteLicenseManagerReportGenerator.AwsLicenseManagerDeleteLicenseManagerReportGenerator,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseManagerReportGenerator.DeleteLicenseManagerReportGeneratorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseManagerReportGenerator
  .deleteLicenseManagerReportGenerator({
    xAmzTarget:
      XAmzTargetDeleteLicenseManagerReportGenerator.AwsLicenseManagerDeleteLicenseManagerReportGenerator,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteLicenseManagerReportGenerator](src/models/xamz-target-delete-license-manager-report-generator.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseManagerReportGenerator.deleteLicenseManagerReportGenerator(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseManagerReportGenerator.DeleteLicenseManagerReportGeneratorError](src/resources/license-manager-report-generator.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseManagerReportGenerator.deleteLicenseManagerReportGenerator(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseManagerReportGenerator.DeleteLicenseManagerReportGeneratorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLicenseManagerReportGenerator(request: LicenseManagerReportGenerator.GetLicenseManagerReportGeneratorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseManagerReportGenerator.GetLicenseManagerReportGeneratorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified report generator.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseManagerReportGenerator.getLicenseManagerReportGenerator({
    xAmzTarget: XAmzTargetGetLicenseManagerReportGenerator.AwsLicenseManagerGetLicenseManagerReportGenerator,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseManagerReportGenerator.GetLicenseManagerReportGeneratorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseManagerReportGenerator
  .getLicenseManagerReportGenerator({
    xAmzTarget: XAmzTargetGetLicenseManagerReportGenerator.AwsLicenseManagerGetLicenseManagerReportGenerator,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLicenseManagerReportGenerator](src/models/xamz-target-get-license-manager-report-generator.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseManagerReportGenerator.getLicenseManagerReportGenerator(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseManagerReportGenerator.GetLicenseManagerReportGeneratorError](src/resources/license-manager-report-generator.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseManagerReportGenerator.getLicenseManagerReportGenerator(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseManagerReportGenerator.GetLicenseManagerReportGeneratorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLicenseManagerReportGenerators(request: LicenseManagerReportGenerator.ListLicenseManagerReportGeneratorsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseManagerReportGenerator.ListLicenseManagerReportGeneratorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the report generators for your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseManagerReportGenerator.listLicenseManagerReportGenerators({
    xAmzTarget:
      XAmzTargetListLicenseManagerReportGenerators.AwsLicenseManagerListLicenseManagerReportGenerators,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseManagerReportGenerator.ListLicenseManagerReportGeneratorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseManagerReportGenerator
  .listLicenseManagerReportGenerators({
    xAmzTarget:
      XAmzTargetListLicenseManagerReportGenerators.AwsLicenseManagerListLicenseManagerReportGenerators,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLicenseManagerReportGenerators](src/models/xamz-target-list-license-manager-report-generators.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseManagerReportGenerator.listLicenseManagerReportGenerators(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseManagerReportGenerator.ListLicenseManagerReportGeneratorsError](src/resources/license-manager-report-generator.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseManagerReportGenerator.listLicenseManagerReportGenerators(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseManagerReportGenerator.ListLicenseManagerReportGeneratorsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLicenseManagerReportGenerator(request: LicenseManagerReportGenerator.UpdateLicenseManagerReportGeneratorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LicenseManagerReportGenerator.UpdateLicenseManagerReportGeneratorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a report generator. After you make changes to a report generator, it starts generating new reports within 60 minutes of being updated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.licenseManagerReportGenerator.updateLicenseManagerReportGenerator({
    xAmzTarget:
      XAmzTargetUpdateLicenseManagerReportGenerator.AwsLicenseManagerUpdateLicenseManagerReportGenerator,
  });
} catch (err) {
  // TODO: Handle 'err' of type LicenseManagerReportGenerator.UpdateLicenseManagerReportGeneratorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseManagerReportGenerator
  .updateLicenseManagerReportGenerator({
    xAmzTarget:
      XAmzTargetUpdateLicenseManagerReportGenerator.AwsLicenseManagerUpdateLicenseManagerReportGenerator,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateLicenseManagerReportGenerator](src/models/xamz-target-update-license-manager-report-generator.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseManagerReportGenerator.updateLicenseManagerReportGenerator(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LicenseManagerReportGenerator.UpdateLicenseManagerReportGeneratorError](src/resources/license-manager-report-generator.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseManagerReportGenerator.updateLicenseManagerReportGenerator(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LicenseManagerReportGenerator.UpdateLicenseManagerReportGeneratorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LicenseServerApi

> Source: [LicenseServerApi](src/resources/license-server-api.ts)

<details>
<summary><code>createLicenseServerEndpoint(request?: LicenseServerApi.CreateLicenseServerEndpointRequest, options?: RequestOptions): ApiPromise&lt;CreateLicenseServerEndpointResponse, LicenseServerApi.CreateLicenseServerEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a network endpoint for the Remote Desktop Services (RDS) license server.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.licenseServerApi.createLicenseServerEndpoint();
  // TODO: Handle 'response' of type CreateLicenseServerEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type LicenseServerApi.CreateLicenseServerEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseServerApi.createLicenseServerEndpoint().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateLicenseServerEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[LicenseServerCreateLicenseServerEndpointRequest](src/models/license-server-create-license-server-endpoint-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseServerApi.createLicenseServerEndpoint(request)`

- **OnSuccess**: <code>[CreateLicenseServerEndpointResponse](src/models/create-license-server-endpoint-response.ts)</code>
- **OnError**: throws <code>[LicenseServerApi.CreateLicenseServerEndpointError](src/resources/license-server-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseServerApi.createLicenseServerEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateLicenseServerEndpointResponse, LicenseServerApi.CreateLicenseServerEndpointError&gt;</code>, with `result.value` of type <code>[CreateLicenseServerEndpointResponse](src/models/create-license-server-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLicenseServerEndpoint(request?: LicenseServerApi.DeleteLicenseServerEndpointRequest, options?: RequestOptions): ApiPromise&lt;DeleteLicenseServerEndpointResponse, LicenseServerApi.DeleteLicenseServerEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a LicenseServerEndpoint resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.licenseServerApi.deleteLicenseServerEndpoint();
  // TODO: Handle 'response' of type DeleteLicenseServerEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type LicenseServerApi.DeleteLicenseServerEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseServerApi.deleteLicenseServerEndpoint().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteLicenseServerEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[LicenseServerDeleteLicenseServerEndpointRequest](src/models/license-server-delete-license-server-endpoint-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseServerApi.deleteLicenseServerEndpoint(request)`

- **OnSuccess**: <code>[DeleteLicenseServerEndpointResponse](src/models/delete-license-server-endpoint-response.ts)</code>
- **OnError**: throws <code>[LicenseServerApi.DeleteLicenseServerEndpointError](src/resources/license-server-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseServerApi.deleteLicenseServerEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteLicenseServerEndpointResponse, LicenseServerApi.DeleteLicenseServerEndpointError&gt;</code>, with `result.value` of type <code>[DeleteLicenseServerEndpointResponse](src/models/delete-license-server-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLicenseServerEndpoints(request?: LicenseServerApi.ListLicenseServerEndpointsRequest, options?: RequestOptions): ApiPromise&lt;ListLicenseServerEndpointsResponse, LicenseServerApi.ListLicenseServerEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the Remote Desktop Services (RDS) License Server endpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.licenseServerApi.listLicenseServerEndpoints();
  // TODO: Handle 'response' of type ListLicenseServerEndpointsResponse
} catch (err) {
  // TODO: Handle 'err' of type LicenseServerApi.ListLicenseServerEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseServerApi.listLicenseServerEndpoints().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListLicenseServerEndpointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[LicenseServerListLicenseServerEndpointsRequest](src/models/license-server-list-license-server-endpoints-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseServerApi.listLicenseServerEndpoints(request)`

- **OnSuccess**: <code>[ListLicenseServerEndpointsResponse](src/models/list-license-server-endpoints-response.ts)</code>
- **OnError**: throws <code>[LicenseServerApi.ListLicenseServerEndpointsError](src/resources/license-server-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseServerApi.listLicenseServerEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListLicenseServerEndpointsResponse, LicenseServerApi.ListLicenseServerEndpointsError&gt;</code>, with `result.value` of type <code>[ListLicenseServerEndpointsResponse](src/models/list-license-server-endpoints-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>checkInLicense(request: Operations.CheckInLicenseRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CheckInLicenseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Checks in the specified license. Check in a license when it is no longer in use.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.checkInLicense({
    xAmzTarget: XAmzTargetAwsLicenseManagerOperationsApi.AwsLicenseManagerCheckInLicense,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CheckInLicenseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .checkInLicense({ xAmzTarget: XAmzTargetAwsLicenseManagerOperationsApi.AwsLicenseManagerCheckInLicense })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsLicenseManagerOperationsApi](src/models/xamz-target-aws-license-manager-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.checkInLicense(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CheckInLicenseError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.checkInLicense(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CheckInLicenseError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>checkoutBorrowLicense(request: Operations.CheckoutBorrowLicenseRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CheckoutBorrowLicenseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Checks out the specified license for offline use.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.checkoutBorrowLicense({
    xAmzTarget: XAmzTargetCheckoutBorrowLicense.AwsLicenseManagerCheckoutBorrowLicense,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CheckoutBorrowLicenseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .checkoutBorrowLicense({
    xAmzTarget: XAmzTargetCheckoutBorrowLicense.AwsLicenseManagerCheckoutBorrowLicense,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCheckoutBorrowLicense](src/models/xamz-target-checkout-borrow-license.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.checkoutBorrowLicense(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CheckoutBorrowLicenseError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.checkoutBorrowLicense(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CheckoutBorrowLicenseError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>checkoutLicense(request: Operations.CheckoutLicenseRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CheckoutLicenseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Checks out the specified license. If the account that created the license is the same that is performing the check out, you must specify the account as the beneficiary.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.checkoutLicense({
    xAmzTarget: XAmzTargetCheckoutLicense.AwsLicenseManagerCheckoutLicense,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CheckoutLicenseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .checkoutLicense({ xAmzTarget: XAmzTargetCheckoutLicense.AwsLicenseManagerCheckoutLicense })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCheckoutLicense](src/models/xamz-target-checkout-license.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.checkoutLicense(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CheckoutLicenseError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.checkoutLicense(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CheckoutLicenseError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createGrantVersion(request: Operations.CreateGrantVersionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreateGrantVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new version of the specified grant. For more information, see Granted licenses in License Manager in the License Manager User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createGrantVersion({
    xAmzTarget: XAmzTargetCreateGrantVersion.AwsLicenseManagerCreateGrantVersion,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateGrantVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createGrantVersion({ xAmzTarget: XAmzTargetCreateGrantVersion.AwsLicenseManagerCreateGrantVersion })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateGrantVersion](src/models/xamz-target-create-grant-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createGrantVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreateGrantVersionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createGrantVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreateGrantVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createLicenseVersion(request: Operations.CreateLicenseVersionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreateLicenseVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new version of the specified license.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createLicenseVersion({
    xAmzTarget: XAmzTargetCreateLicenseVersion.AwsLicenseManagerCreateLicenseVersion,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateLicenseVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createLicenseVersion({ xAmzTarget: XAmzTargetCreateLicenseVersion.AwsLicenseManagerCreateLicenseVersion })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateLicenseVersion](src/models/xamz-target-create-license-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createLicenseVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreateLicenseVersionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createLicenseVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreateLicenseVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>extendLicenseConsumption(request: Operations.ExtendLicenseConsumptionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ExtendLicenseConsumptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Extends the expiration date for license consumption.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.extendLicenseConsumption({
    xAmzTarget: XAmzTargetExtendLicenseConsumption.AwsLicenseManagerExtendLicenseConsumption,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ExtendLicenseConsumptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .extendLicenseConsumption({
    xAmzTarget: XAmzTargetExtendLicenseConsumption.AwsLicenseManagerExtendLicenseConsumption,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetExtendLicenseConsumption](src/models/xamz-target-extend-license-consumption.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.extendLicenseConsumption(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ExtendLicenseConsumptionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.extendLicenseConsumption(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ExtendLicenseConsumptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessToken(request: Operations.GetAccessTokenRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetAccessTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a temporary access token to use with AssumeRoleWithWebIdentity. Access tokens are valid for one hour.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getAccessToken({
    xAmzTarget: XAmzTargetGetAccessToken.AwsLicenseManagerGetAccessToken,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAccessTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getAccessToken({ xAmzTarget: XAmzTargetGetAccessToken.AwsLicenseManagerGetAccessToken })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAccessToken](src/models/xamz-target-get-access-token.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAccessToken(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetAccessTokenError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAccessToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetAccessTokenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLicenseUsage(request: Operations.GetLicenseUsageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetLicenseUsageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets detailed information about the usage of the specified license.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getLicenseUsage({
    xAmzTarget: XAmzTargetGetLicenseUsage.AwsLicenseManagerGetLicenseUsage,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetLicenseUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getLicenseUsage({ xAmzTarget: XAmzTargetGetLicenseUsage.AwsLicenseManagerGetLicenseUsage })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLicenseUsage](src/models/xamz-target-get-license-usage.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getLicenseUsage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetLicenseUsageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getLicenseUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetLicenseUsageError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getServiceSettings(request: Operations.GetServiceSettingsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetServiceSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the License Manager settings for the current Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getServiceSettings({
    xAmzTarget: XAmzTargetGetServiceSettings.AwsLicenseManagerGetServiceSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetServiceSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getServiceSettings({ xAmzTarget: XAmzTargetGetServiceSettings.AwsLicenseManagerGetServiceSettings })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetServiceSettings](src/models/xamz-target-get-service-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getServiceSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetServiceSettingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getServiceSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetServiceSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getServiceSettingsAwsLicenseManagerOperationsApi(options?: RequestOptions): ApiPromise&lt;LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse, Operations.GetServiceSettingsAwsLicenseManagerOperationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Linux subscriptions service settings for your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getServiceSettingsAwsLicenseManagerOperationsApi();
  // TODO: Handle 'response' of type LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetServiceSettingsAwsLicenseManagerOperationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getServiceSettingsAwsLicenseManagerOperationsApi().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getServiceSettingsAwsLicenseManagerOperationsApi()`

- **OnSuccess**: <code>[LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse](src/models/license-manager-linux-subscriptions-get-service-settings-response.ts)</code>
- **OnError**: throws <code>[Operations.GetServiceSettingsAwsLicenseManagerOperationsApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getServiceSettingsAwsLicenseManagerOperationsApi().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse, Operations.GetServiceSettingsAwsLicenseManagerOperationsApiError&gt;</code>, with `result.value` of type <code>[LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse](src/models/license-manager-linux-subscriptions-get-service-settings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssetsForLicenseAssetGroup(request: Operations.ListAssetsForLicenseAssetGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAssetsForLicenseAssetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists assets for a license asset group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAssetsForLicenseAssetGroup({
    xAmzTarget: XAmzTargetListAssetsForLicenseAssetGroup.AwsLicenseManagerListAssetsForLicenseAssetGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAssetsForLicenseAssetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAssetsForLicenseAssetGroup({
    xAmzTarget: XAmzTargetListAssetsForLicenseAssetGroup.AwsLicenseManagerListAssetsForLicenseAssetGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAssetsForLicenseAssetGroup](src/models/xamz-target-list-assets-for-license-asset-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAssetsForLicenseAssetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAssetsForLicenseAssetGroupError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAssetsForLicenseAssetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAssetsForLicenseAssetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssociationsForLicenseConfiguration(request: Operations.ListAssociationsForLicenseConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAssociationsForLicenseConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the resource associations for the specified license configuration. Resource associations need not consume licenses from a license configuration. For example, an AMI or a stopped instance might not consume a license (depending on the license rules).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAssociationsForLicenseConfiguration({
    xAmzTarget:
      XAmzTargetListAssociationsForLicenseConfiguration.AwsLicenseManagerListAssociationsForLicenseConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAssociationsForLicenseConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAssociationsForLicenseConfiguration({
    xAmzTarget:
      XAmzTargetListAssociationsForLicenseConfiguration.AwsLicenseManagerListAssociationsForLicenseConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAssociationsForLicenseConfiguration](src/models/xamz-target-list-associations-for-license-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAssociationsForLicenseConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAssociationsForLicenseConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAssociationsForLicenseConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAssociationsForLicenseConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDistributedGrants(request: Operations.ListDistributedGrantsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListDistributedGrantsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the grants distributed for the specified license.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listDistributedGrants({
    xAmzTarget: XAmzTargetListDistributedGrants.AwsLicenseManagerListDistributedGrants,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListDistributedGrantsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listDistributedGrants({
    xAmzTarget: XAmzTargetListDistributedGrants.AwsLicenseManagerListDistributedGrants,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListDistributedGrants](src/models/xamz-target-list-distributed-grants.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listDistributedGrants(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListDistributedGrantsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listDistributedGrants(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListDistributedGrantsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFailuresForLicenseConfigurationOperations(request: Operations.ListFailuresForLicenseConfigurationOperationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListFailuresForLicenseConfigurationOperationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the license configuration operations that failed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listFailuresForLicenseConfigurationOperations({
    xAmzTarget:
      XAmzTargetListFailuresForLicenseConfigurationOperations.AwsLicenseManagerListFailuresForLicenseConfigurationOperations,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListFailuresForLicenseConfigurationOperationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listFailuresForLicenseConfigurationOperations({
    xAmzTarget:
      XAmzTargetListFailuresForLicenseConfigurationOperations.AwsLicenseManagerListFailuresForLicenseConfigurationOperations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListFailuresForLicenseConfigurationOperations](src/models/xamz-target-list-failures-for-license-configuration-operations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listFailuresForLicenseConfigurationOperations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListFailuresForLicenseConfigurationOperationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listFailuresForLicenseConfigurationOperations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListFailuresForLicenseConfigurationOperationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInstances(request?: Operations.ListInstancesRequest, options?: RequestOptions): ApiPromise&lt;ListInstancesResponse, Operations.ListInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the EC2 instances providing user-based subscriptions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listInstances();
  // TODO: Handle 'response' of type ListInstancesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listInstances().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInstancesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[InstanceListInstancesRequest](src/models/instance-list-instances-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listInstances(request)`

- **OnSuccess**: <code>[ListInstancesResponse](src/models/list-instances-response.ts)</code>
- **OnError**: throws <code>[Operations.ListInstancesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInstancesResponse, Operations.ListInstancesError&gt;</code>, with `result.value` of type <code>[ListInstancesResponse](src/models/list-instances-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLicenseSpecificationsForResource(request: Operations.ListLicenseSpecificationsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListLicenseSpecificationsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the license configurations for the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listLicenseSpecificationsForResource({
    xAmzTarget:
      XAmzTargetListLicenseSpecificationsForResource.AwsLicenseManagerListLicenseSpecificationsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListLicenseSpecificationsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listLicenseSpecificationsForResource({
    xAmzTarget:
      XAmzTargetListLicenseSpecificationsForResource.AwsLicenseManagerListLicenseSpecificationsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLicenseSpecificationsForResource](src/models/xamz-target-list-license-specifications-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listLicenseSpecificationsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListLicenseSpecificationsForResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listLicenseSpecificationsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListLicenseSpecificationsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLicenseVersions(request: Operations.ListLicenseVersionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListLicenseVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all versions of the specified license.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listLicenseVersions({
    xAmzTarget: XAmzTargetListLicenseVersions.AwsLicenseManagerListLicenseVersions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListLicenseVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listLicenseVersions({ xAmzTarget: XAmzTargetListLicenseVersions.AwsLicenseManagerListLicenseVersions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLicenseVersions](src/models/xamz-target-list-license-versions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listLicenseVersions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListLicenseVersionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listLicenseVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListLicenseVersionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReceivedGrants(request: Operations.ListReceivedGrantsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListReceivedGrantsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists grants that are received. Received grants are grants created while specifying the recipient as this Amazon Web Services account, your organization, or an organizational unit (OU) to which this member account belongs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listReceivedGrants({
    xAmzTarget: XAmzTargetListReceivedGrants.AwsLicenseManagerListReceivedGrants,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListReceivedGrantsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listReceivedGrants({ xAmzTarget: XAmzTargetListReceivedGrants.AwsLicenseManagerListReceivedGrants })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListReceivedGrants](src/models/xamz-target-list-received-grants.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listReceivedGrants(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListReceivedGrantsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listReceivedGrants(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListReceivedGrantsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReceivedGrantsForOrganization(request: Operations.ListReceivedGrantsForOrganizationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListReceivedGrantsForOrganizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the grants received for all accounts in the organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listReceivedGrantsForOrganization({
    xAmzTarget:
      XAmzTargetListReceivedGrantsForOrganization.AwsLicenseManagerListReceivedGrantsForOrganization,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListReceivedGrantsForOrganizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listReceivedGrantsForOrganization({
    xAmzTarget:
      XAmzTargetListReceivedGrantsForOrganization.AwsLicenseManagerListReceivedGrantsForOrganization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListReceivedGrantsForOrganization](src/models/xamz-target-list-received-grants-for-organization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listReceivedGrantsForOrganization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListReceivedGrantsForOrganizationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listReceivedGrantsForOrganization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListReceivedGrantsForOrganizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReceivedLicenses(request: Operations.ListReceivedLicensesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListReceivedLicensesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists received licenses.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listReceivedLicenses({
    xAmzTarget: XAmzTargetListReceivedLicenses.AwsLicenseManagerListReceivedLicenses,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListReceivedLicensesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listReceivedLicenses({ xAmzTarget: XAmzTargetListReceivedLicenses.AwsLicenseManagerListReceivedLicenses })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListReceivedLicenses](src/models/xamz-target-list-received-licenses.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listReceivedLicenses(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListReceivedLicensesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listReceivedLicenses(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListReceivedLicensesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReceivedLicensesForOrganization(request: Operations.ListReceivedLicensesForOrganizationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListReceivedLicensesForOrganizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the licenses received for all accounts in the organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listReceivedLicensesForOrganization({
    xAmzTarget:
      XAmzTargetListReceivedLicensesForOrganization.AwsLicenseManagerListReceivedLicensesForOrganization,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListReceivedLicensesForOrganizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listReceivedLicensesForOrganization({
    xAmzTarget:
      XAmzTargetListReceivedLicensesForOrganization.AwsLicenseManagerListReceivedLicensesForOrganization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListReceivedLicensesForOrganization](src/models/xamz-target-list-received-licenses-for-organization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listReceivedLicensesForOrganization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListReceivedLicensesForOrganizationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listReceivedLicensesForOrganization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListReceivedLicensesForOrganizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listResourceInventory(request: Operations.ListResourceInventoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListResourceInventoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists resources managed using Systems Manager inventory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listResourceInventory({
    xAmzTarget: XAmzTargetListResourceInventory.AwsLicenseManagerListResourceInventory,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListResourceInventoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listResourceInventory({
    xAmzTarget: XAmzTargetListResourceInventory.AwsLicenseManagerListResourceInventory,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListResourceInventory](src/models/xamz-target-list-resource-inventory.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listResourceInventory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListResourceInventoryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listResourceInventory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListResourceInventoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Operations.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags for the specified resource. For more information about tagging support in License Manager, see the TagResource operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.AwsLicenseManagerListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listTagsForResource({ xAmzTarget: XAmzTargetListTagsForResource.AwsLicenseManagerListTagsForResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListTagsForResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource1(request: Operations.ListTagsForResource1Request, options?: RequestOptions): ApiPromise&lt;LicenseManagerUserSubscriptionsListTagsForResourceResponse, Operations.ListTagsForResource1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the list of tags for the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listTagsForResource1({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type LicenseManagerUserSubscriptionsListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTagsForResource1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listTagsForResource1({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LicenseManagerUserSubscriptionsListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource whose tags you want to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTagsForResource1(request)`

- **OnSuccess**: <code>[LicenseManagerUserSubscriptionsListTagsForResourceResponse](src/models/license-manager-user-subscriptions-list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Operations.ListTagsForResource1Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTagsForResource1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LicenseManagerUserSubscriptionsListTagsForResourceResponse, Operations.ListTagsForResource1Error&gt;</code>, with `result.value` of type <code>[LicenseManagerUserSubscriptionsListTagsForResourceResponse](src/models/license-manager-user-subscriptions-list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResourceAwsLicenseManagerOperationsApi(request: Operations.ListTagsForResourceAwsLicenseManagerOperationsApiRequest, options?: RequestOptions): ApiPromise&lt;LicenseManagerLinuxSubscriptionsListTagsForResourceResponse, Operations.ListTagsForResourceAwsLicenseManagerOperationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the metadata tags that are assigned to the specified Amazon Web Services resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listTagsForResourceAwsLicenseManagerOperationsApi({
    resourceArn: "some example string",
  });
  // TODO: Handle 'response' of type LicenseManagerLinuxSubscriptionsListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTagsForResourceAwsLicenseManagerOperationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listTagsForResourceAwsLicenseManagerOperationsApi({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LicenseManagerLinuxSubscriptionsListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource for which to list metadata tags. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTagsForResourceAwsLicenseManagerOperationsApi(request)`

- **OnSuccess**: <code>[LicenseManagerLinuxSubscriptionsListTagsForResourceResponse](src/models/license-manager-linux-subscriptions-list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Operations.ListTagsForResourceAwsLicenseManagerOperationsApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTagsForResourceAwsLicenseManagerOperationsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LicenseManagerLinuxSubscriptionsListTagsForResourceResponse, Operations.ListTagsForResourceAwsLicenseManagerOperationsApiError&gt;</code>, with `result.value` of type <code>[LicenseManagerLinuxSubscriptionsListTagsForResourceResponse](src/models/license-manager-linux-subscriptions-list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listUsageForLicenseConfiguration(request: Operations.ListUsageForLicenseConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListUsageForLicenseConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all license usage records for a license configuration, displaying license consumption details by resource at a selected point in time. Use this action to audit the current license consumption for any license inventory and configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listUsageForLicenseConfiguration({
    xAmzTarget: XAmzTargetListUsageForLicenseConfiguration.AwsLicenseManagerListUsageForLicenseConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListUsageForLicenseConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listUsageForLicenseConfiguration({
    xAmzTarget: XAmzTargetListUsageForLicenseConfiguration.AwsLicenseManagerListUsageForLicenseConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListUsageForLicenseConfiguration](src/models/xamz-target-list-usage-for-license-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listUsageForLicenseConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListUsageForLicenseConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listUsageForLicenseConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListUsageForLicenseConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds the specified tags to the specified resource. The following resources support tagging in License Manager: Licenses Grants License configurations Report generators

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.tagResource({ xAmzTarget: XAmzTargetTagResource.AwsLicenseManagerTagResource });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResource({ xAmzTarget: XAmzTargetTagResource.AwsLicenseManagerTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource1(request: Operations.TagResource1Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.TagResource1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds tags to a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.tagResource1({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResource1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.tagResource1({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource that you want to tag. |
| <code>body?</code> | <code>[TagsRequestTagResource](src/models/tags-request-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource1(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.TagResource1Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.TagResource1Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResourceAwsLicenseManagerOperationsApi(request: Operations.TagResourceAwsLicenseManagerOperationsApiRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.TagResourceAwsLicenseManagerOperationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add metadata tags to the specified Amazon Web Services resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.tagResourceAwsLicenseManagerOperationsApi({
    resourceArn: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceAwsLicenseManagerOperationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResourceAwsLicenseManagerOperationsApi({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the Amazon Web Services resource to which to add the specified metadata tags. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResourceAwsLicenseManagerOperationsApi(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.TagResourceAwsLicenseManagerOperationsApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResourceAwsLicenseManagerOperationsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.TagResourceAwsLicenseManagerOperationsApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified tags from the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.untagResource({
    xAmzTarget: XAmzTargetUntagResource.AwsLicenseManagerUntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.AwsLicenseManagerUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource1(request: Operations.UntagResource1Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.UntagResource1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.untagResource1({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResource1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource1({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource that you want to remove tags from. |
| <code>tagKeys</code> | <code>string[]</code> | The tag keys to remove from the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource1(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.UntagResource1Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.UntagResource1Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResourceAwsLicenseManagerOperationsApi(request: Operations.UntagResourceAwsLicenseManagerOperationsApiRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.UntagResourceAwsLicenseManagerOperationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove one or more metadata tag from the specified Amazon Web Services resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.untagResourceAwsLicenseManagerOperationsApi({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceAwsLicenseManagerOperationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResourceAwsLicenseManagerOperationsApi({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the Amazon Web Services resource to remove the metadata tags from. |
| <code>tagKeys</code> | <code>string[]</code> | A list of metadata tag keys to remove from the requested resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResourceAwsLicenseManagerOperationsApi(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.UntagResourceAwsLicenseManagerOperationsApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResourceAwsLicenseManagerOperationsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.UntagResourceAwsLicenseManagerOperationsApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLicenseSpecificationsForResource(request: Operations.UpdateLicenseSpecificationsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateLicenseSpecificationsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or removes the specified license configurations for the specified Amazon Web Services resource. You can update the license specifications of AMIs, instances, and hosts. You cannot update the license specifications for launch templates and CloudFormation templates, as they send license configurations to the operation that creates the resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateLicenseSpecificationsForResource({
    xAmzTarget:
      XAmzTargetUpdateLicenseSpecificationsForResource.AwsLicenseManagerUpdateLicenseSpecificationsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateLicenseSpecificationsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateLicenseSpecificationsForResource({
    xAmzTarget:
      XAmzTargetUpdateLicenseSpecificationsForResource.AwsLicenseManagerUpdateLicenseSpecificationsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateLicenseSpecificationsForResource](src/models/xamz-target-update-license-specifications-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateLicenseSpecificationsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateLicenseSpecificationsForResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateLicenseSpecificationsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateLicenseSpecificationsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateServiceSettings(request: Operations.UpdateServiceSettingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateServiceSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates License Manager settings for the current Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateServiceSettings({
    xAmzTarget: XAmzTargetUpdateServiceSettings.AwsLicenseManagerUpdateServiceSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateServiceSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateServiceSettings({
    xAmzTarget: XAmzTargetUpdateServiceSettings.AwsLicenseManagerUpdateServiceSettings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateServiceSettings](src/models/xamz-target-update-service-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateServiceSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateServiceSettingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateServiceSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateServiceSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateServiceSettingsAwsLicenseManagerOperationsApi(request?: Operations.UpdateServiceSettingsAwsLicenseManagerOperationsApiRequest, options?: RequestOptions): ApiPromise&lt;LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse, Operations.UpdateServiceSettingsAwsLicenseManagerOperationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the service settings for Linux subscriptions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateServiceSettingsAwsLicenseManagerOperationsApi();
  // TODO: Handle 'response' of type LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateServiceSettingsAwsLicenseManagerOperationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateServiceSettingsAwsLicenseManagerOperationsApi().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SubscriptionUpdateServiceSettingsRequest](src/models/subscription-update-service-settings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateServiceSettingsAwsLicenseManagerOperationsApi(request)`

- **OnSuccess**: <code>[LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse](src/models/license-manager-linux-subscriptions-update-service-settings-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateServiceSettingsAwsLicenseManagerOperationsApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateServiceSettingsAwsLicenseManagerOperationsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse, Operations.UpdateServiceSettingsAwsLicenseManagerOperationsApiError&gt;</code>, with `result.value` of type <code>[LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse](src/models/license-manager-linux-subscriptions-update-service-settings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SubscriptionApi

> Source: [SubscriptionApi](src/resources/subscription-api.ts)

<details>
<summary><code>deregisterSubscriptionProvider(request?: SubscriptionApi.DeregisterSubscriptionProviderRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, SubscriptionApi.DeregisterSubscriptionProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove a third-party subscription provider from the Bring Your Own License (BYOL) subscriptions registered to your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionApi.deregisterSubscriptionProvider();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionApi.DeregisterSubscriptionProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionApi.deregisterSubscriptionProvider().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SubscriptionDeregisterSubscriptionProviderRequest](src/models/subscription-deregister-subscription-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionApi.deregisterSubscriptionProvider(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[SubscriptionApi.DeregisterSubscriptionProviderError](src/resources/subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionApi.deregisterSubscriptionProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, SubscriptionApi.DeregisterSubscriptionProviderError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRegisteredSubscriptionProvider(request?: SubscriptionApi.GetRegisteredSubscriptionProviderRequest, options?: RequestOptions): ApiPromise&lt;GetRegisteredSubscriptionProviderResponse, SubscriptionApi.GetRegisteredSubscriptionProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get details for a Bring Your Own License (BYOL) subscription that's registered to your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionApi.getRegisteredSubscriptionProvider();
  // TODO: Handle 'response' of type GetRegisteredSubscriptionProviderResponse
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionApi.GetRegisteredSubscriptionProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionApi.getRegisteredSubscriptionProvider().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRegisteredSubscriptionProviderResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SubscriptionGetRegisteredSubscriptionProviderRequest](src/models/subscription-get-registered-subscription-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionApi.getRegisteredSubscriptionProvider(request)`

- **OnSuccess**: <code>[GetRegisteredSubscriptionProviderResponse](src/models/get-registered-subscription-provider-response.ts)</code>
- **OnError**: throws <code>[SubscriptionApi.GetRegisteredSubscriptionProviderError](src/resources/subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionApi.getRegisteredSubscriptionProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRegisteredSubscriptionProviderResponse, SubscriptionApi.GetRegisteredSubscriptionProviderError&gt;</code>, with `result.value` of type <code>[GetRegisteredSubscriptionProviderResponse](src/models/get-registered-subscription-provider-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getServiceSettings2(options?: RequestOptions): ApiPromise&lt;LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse, SubscriptionApi.GetServiceSettings2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Linux subscriptions service settings for your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionApi.getServiceSettings2();
  // TODO: Handle 'response' of type LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionApi.GetServiceSettings2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionApi.getServiceSettings2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionApi.getServiceSettings2()`

- **OnSuccess**: <code>[LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse](src/models/license-manager-linux-subscriptions-get-service-settings-response.ts)</code>
- **OnError**: throws <code>[SubscriptionApi.GetServiceSettings2Error](src/resources/subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionApi.getServiceSettings2().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse, SubscriptionApi.GetServiceSettings2Error&gt;</code>, with `result.value` of type <code>[LicenseManagerLinuxSubscriptionsGetServiceSettingsResponse](src/models/license-manager-linux-subscriptions-get-service-settings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLinuxSubscriptionInstances(request?: SubscriptionApi.ListLinuxSubscriptionInstancesRequest, options?: RequestOptions): ApiPromise&lt;ListLinuxSubscriptionInstancesResponse, SubscriptionApi.ListLinuxSubscriptionInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the running Amazon EC2 instances that were discovered with commercial Linux subscriptions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionApi.listLinuxSubscriptionInstances();
  // TODO: Handle 'response' of type ListLinuxSubscriptionInstancesResponse
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionApi.ListLinuxSubscriptionInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionApi.listLinuxSubscriptionInstances().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListLinuxSubscriptionInstancesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SubscriptionListLinuxSubscriptionInstancesRequest](src/models/subscription-list-linux-subscription-instances-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionApi.listLinuxSubscriptionInstances(request)`

- **OnSuccess**: <code>[ListLinuxSubscriptionInstancesResponse](src/models/list-linux-subscription-instances-response.ts)</code>
- **OnError**: throws <code>[SubscriptionApi.ListLinuxSubscriptionInstancesError](src/resources/subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionApi.listLinuxSubscriptionInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListLinuxSubscriptionInstancesResponse, SubscriptionApi.ListLinuxSubscriptionInstancesError&gt;</code>, with `result.value` of type <code>[ListLinuxSubscriptionInstancesResponse](src/models/list-linux-subscription-instances-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLinuxSubscriptions(request?: SubscriptionApi.ListLinuxSubscriptionsRequest, options?: RequestOptions): ApiPromise&lt;ListLinuxSubscriptionsResponse, SubscriptionApi.ListLinuxSubscriptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Linux subscriptions that have been discovered. If you have linked your organization, the returned results will include data aggregated across your accounts in Organizations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionApi.listLinuxSubscriptions();
  // TODO: Handle 'response' of type ListLinuxSubscriptionsResponse
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionApi.ListLinuxSubscriptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionApi.listLinuxSubscriptions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListLinuxSubscriptionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SubscriptionListLinuxSubscriptionsRequest](src/models/subscription-list-linux-subscriptions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionApi.listLinuxSubscriptions(request)`

- **OnSuccess**: <code>[ListLinuxSubscriptionsResponse](src/models/list-linux-subscriptions-response.ts)</code>
- **OnError**: throws <code>[SubscriptionApi.ListLinuxSubscriptionsError](src/resources/subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionApi.listLinuxSubscriptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListLinuxSubscriptionsResponse, SubscriptionApi.ListLinuxSubscriptionsError&gt;</code>, with `result.value` of type <code>[ListLinuxSubscriptionsResponse](src/models/list-linux-subscriptions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRegisteredSubscriptionProviders(request?: SubscriptionApi.ListRegisteredSubscriptionProvidersRequest, options?: RequestOptions): ApiPromise&lt;ListRegisteredSubscriptionProvidersResponse, SubscriptionApi.ListRegisteredSubscriptionProvidersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List Bring Your Own License (BYOL) subscription registration resources for your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionApi.listRegisteredSubscriptionProviders();
  // TODO: Handle 'response' of type ListRegisteredSubscriptionProvidersResponse
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionApi.ListRegisteredSubscriptionProvidersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionApi.listRegisteredSubscriptionProviders().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRegisteredSubscriptionProvidersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SubscriptionListRegisteredSubscriptionProvidersRequest](src/models/subscription-list-registered-subscription-providers-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionApi.listRegisteredSubscriptionProviders(request)`

- **OnSuccess**: <code>[ListRegisteredSubscriptionProvidersResponse](src/models/list-registered-subscription-providers-response.ts)</code>
- **OnError**: throws <code>[SubscriptionApi.ListRegisteredSubscriptionProvidersError](src/resources/subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionApi.listRegisteredSubscriptionProviders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRegisteredSubscriptionProvidersResponse, SubscriptionApi.ListRegisteredSubscriptionProvidersError&gt;</code>, with `result.value` of type <code>[ListRegisteredSubscriptionProvidersResponse](src/models/list-registered-subscription-providers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerSubscriptionProvider(request?: SubscriptionApi.RegisterSubscriptionProviderRequest, options?: RequestOptions): ApiPromise&lt;RegisterSubscriptionProviderResponse, SubscriptionApi.RegisterSubscriptionProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Register the supported third-party subscription provider for your Bring Your Own License (BYOL) subscription.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionApi.registerSubscriptionProvider();
  // TODO: Handle 'response' of type RegisterSubscriptionProviderResponse
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionApi.RegisterSubscriptionProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionApi.registerSubscriptionProvider().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RegisterSubscriptionProviderResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SubscriptionRegisterSubscriptionProviderRequest](src/models/subscription-register-subscription-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionApi.registerSubscriptionProvider(request)`

- **OnSuccess**: <code>[RegisterSubscriptionProviderResponse](src/models/register-subscription-provider-response.ts)</code>
- **OnError**: throws <code>[SubscriptionApi.RegisterSubscriptionProviderError](src/resources/subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionApi.registerSubscriptionProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RegisterSubscriptionProviderResponse, SubscriptionApi.RegisterSubscriptionProviderError&gt;</code>, with `result.value` of type <code>[RegisterSubscriptionProviderResponse](src/models/register-subscription-provider-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateServiceSettings2(request?: SubscriptionApi.UpdateServiceSettings2Request, options?: RequestOptions): ApiPromise&lt;LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse, SubscriptionApi.UpdateServiceSettings2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the service settings for Linux subscriptions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptionApi.updateServiceSettings2();
  // TODO: Handle 'response' of type LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionApi.UpdateServiceSettings2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionApi.updateServiceSettings2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SubscriptionUpdateServiceSettingsRequest](src/models/subscription-update-service-settings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionApi.updateServiceSettings2(request)`

- **OnSuccess**: <code>[LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse](src/models/license-manager-linux-subscriptions-update-service-settings-response.ts)</code>
- **OnError**: throws <code>[SubscriptionApi.UpdateServiceSettings2Error](src/resources/subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionApi.updateServiceSettings2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse, SubscriptionApi.UpdateServiceSettings2Error&gt;</code>, with `result.value` of type <code>[LicenseManagerLinuxSubscriptionsUpdateServiceSettingsResponse](src/models/license-manager-linux-subscriptions-update-service-settings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Token

> Source: [Token](src/resources/token.ts)

<details>
<summary><code>createToken(request: Token.CreateTokenRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Token.CreateTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a long-lived token. A refresh token is a JWT token used to get an access token. With an access token, you can call AssumeRoleWithWebIdentity to get role credentials that you can use to call License Manager to manage the specified license.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.token.createToken({
    xAmzTarget: XAmzTargetAwsLicenseManagerTokenApi.AwsLicenseManagerCreateToken,
  });
} catch (err) {
  // TODO: Handle 'err' of type Token.CreateTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.token
  .createToken({ xAmzTarget: XAmzTargetAwsLicenseManagerTokenApi.AwsLicenseManagerCreateToken })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsLicenseManagerTokenApi](src/models/xamz-target-aws-license-manager-token-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.token.createToken(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Token.CreateTokenError](src/resources/token.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.token.createToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Token.CreateTokenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteToken(request: Token.DeleteTokenRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Token.DeleteTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified token. Must be called in the license home Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.token.deleteToken({ xAmzTarget: XAmzTargetDeleteToken.AwsLicenseManagerDeleteToken });
} catch (err) {
  // TODO: Handle 'err' of type Token.DeleteTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.token
  .deleteToken({ xAmzTarget: XAmzTargetDeleteToken.AwsLicenseManagerDeleteToken })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteToken](src/models/xamz-target-delete-token.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.token.deleteToken(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Token.DeleteTokenError](src/resources/token.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.token.deleteToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Token.DeleteTokenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTokens(request: Token.ListTokensRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Token.ListTokensError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists your tokens.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.token.listTokens({ xAmzTarget: XAmzTargetListTokens.AwsLicenseManagerListTokens });
} catch (err) {
  // TODO: Handle 'err' of type Token.ListTokensError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.token
  .listTokens({ xAmzTarget: XAmzTargetListTokens.AwsLicenseManagerListTokens })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTokens](src/models/xamz-target-list-tokens.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.token.listTokens(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Token.ListTokensError](src/resources/token.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.token.listTokens(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Token.ListTokensError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## User

> Source: [User](src/resources/user.ts)

<details>
<summary><code>associateUser(request?: User.AssociateUserRequest, options?: RequestOptions): ApiPromise&lt;AssociateUserResponse, User.AssociateUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates the user to an EC2 instance to utilize user-based subscriptions. Your estimated bill for charges on the number of users and related costs will take 48 hours to appear for billing periods that haven't closed (marked as Pending billing status) in Amazon Web Services Billing. For more information, see Viewing your monthly charges in the Amazon Web Services Billing User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.user.associateUser();
  // TODO: Handle 'response' of type AssociateUserResponse
} catch (err) {
  // TODO: Handle 'err' of type User.AssociateUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.user.associateUser().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssociateUserResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UserAssociateUserRequest](src/models/user-associate-user-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.user.associateUser(request)`

- **OnSuccess**: <code>[AssociateUserResponse](src/models/associate-user-response.ts)</code>
- **OnError**: throws <code>[User.AssociateUserError](src/resources/user.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.user.associateUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssociateUserResponse, User.AssociateUserError&gt;</code>, with `result.value` of type <code>[AssociateUserResponse](src/models/associate-user-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateUser(request?: User.DisassociateUserRequest, options?: RequestOptions): ApiPromise&lt;DisassociateUserResponse, User.DisassociateUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates the user from an EC2 instance providing user-based subscriptions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.user.disassociateUser();
  // TODO: Handle 'response' of type DisassociateUserResponse
} catch (err) {
  // TODO: Handle 'err' of type User.DisassociateUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.user.disassociateUser().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisassociateUserResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UserDisassociateUserRequest](src/models/user-disassociate-user-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.user.disassociateUser(request)`

- **OnSuccess**: <code>[DisassociateUserResponse](src/models/disassociate-user-response.ts)</code>
- **OnError**: throws <code>[User.DisassociateUserError](src/resources/user.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.user.disassociateUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisassociateUserResponse, User.DisassociateUserError&gt;</code>, with `result.value` of type <code>[DisassociateUserResponse](src/models/disassociate-user-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProductSubscriptions(request?: User.ListProductSubscriptionsRequest, options?: RequestOptions): ApiPromise&lt;ListProductSubscriptionsResponse, User.ListProductSubscriptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the user-based subscription products available from an identity provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.user.listProductSubscriptions();
  // TODO: Handle 'response' of type ListProductSubscriptionsResponse
} catch (err) {
  // TODO: Handle 'err' of type User.ListProductSubscriptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.user.listProductSubscriptions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProductSubscriptionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UserListProductSubscriptionsRequest](src/models/user-list-product-subscriptions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.user.listProductSubscriptions(request)`

- **OnSuccess**: <code>[ListProductSubscriptionsResponse](src/models/list-product-subscriptions-response.ts)</code>
- **OnError**: throws <code>[User.ListProductSubscriptionsError](src/resources/user.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.user.listProductSubscriptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProductSubscriptionsResponse, User.ListProductSubscriptionsError&gt;</code>, with `result.value` of type <code>[ListProductSubscriptionsResponse](src/models/list-product-subscriptions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listUserAssociations(request?: User.ListUserAssociationsRequest, options?: RequestOptions): ApiPromise&lt;ListUserAssociationsResponse, User.ListUserAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists user associations for an identity provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.user.listUserAssociations();
  // TODO: Handle 'response' of type ListUserAssociationsResponse
} catch (err) {
  // TODO: Handle 'err' of type User.ListUserAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.user.listUserAssociations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListUserAssociationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UserListUserAssociationsRequest](src/models/user-list-user-associations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.user.listUserAssociations(request)`

- **OnSuccess**: <code>[ListUserAssociationsResponse](src/models/list-user-associations-response.ts)</code>
- **OnError**: throws <code>[User.ListUserAssociationsError](src/resources/user.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.user.listUserAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListUserAssociationsResponse, User.ListUserAssociationsError&gt;</code>, with `result.value` of type <code>[ListUserAssociationsResponse](src/models/list-user-associations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startProductSubscription(request?: User.StartProductSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;StartProductSubscriptionResponse, User.StartProductSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a product subscription for a user with the specified identity provider. Your estimated bill for charges on the number of users and related costs will take 48 hours to appear for billing periods that haven't closed (marked as Pending billing status) in Amazon Web Services Billing. For more information, see Viewing your monthly charges in the Amazon Web Services Billing User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.user.startProductSubscription();
  // TODO: Handle 'response' of type StartProductSubscriptionResponse
} catch (err) {
  // TODO: Handle 'err' of type User.StartProductSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.user.startProductSubscription().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartProductSubscriptionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UserStartProductSubscriptionRequest](src/models/user-start-product-subscription-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.user.startProductSubscription(request)`

- **OnSuccess**: <code>[StartProductSubscriptionResponse](src/models/start-product-subscription-response.ts)</code>
- **OnError**: throws <code>[User.StartProductSubscriptionError](src/resources/user.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.user.startProductSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartProductSubscriptionResponse, User.StartProductSubscriptionError&gt;</code>, with `result.value` of type <code>[StartProductSubscriptionResponse](src/models/start-product-subscription-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopProductSubscription(request?: User.StopProductSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;StopProductSubscriptionResponse, User.StopProductSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a product subscription for a user with the specified identity provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.user.stopProductSubscription();
  // TODO: Handle 'response' of type StopProductSubscriptionResponse
} catch (err) {
  // TODO: Handle 'err' of type User.StopProductSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.user.stopProductSubscription().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopProductSubscriptionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UserStopProductSubscriptionRequest](src/models/user-stop-product-subscription-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.user.stopProductSubscription(request)`

- **OnSuccess**: <code>[StopProductSubscriptionResponse](src/models/stop-product-subscription-response.ts)</code>
- **OnError**: throws <code>[User.StopProductSubscriptionError](src/resources/user.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.user.stopProductSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopProductSubscriptionResponse, User.StopProductSubscriptionError&gt;</code>, with `result.value` of type <code>[StopProductSubscriptionResponse](src/models/stop-product-subscription-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonLicenseManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

