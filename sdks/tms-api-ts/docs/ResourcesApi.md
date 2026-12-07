# ResourcesApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**authorizeResourceProvider**](ResourcesApi.md#authorizeresourceprovider) | **GET** /resources/providers/authorize | Start OAuth authorization for linking an authenticated user\&#39;s resource-provider account. |
| [**getResource**](ResourcesApi.md#getresource) | **GET** /resources/{provider_id}/{provider_account_id} | List resources for an account at a resource provider. |
| [**listLinkedResourceProviders**](ResourcesApi.md#listlinkedresourceproviders) | **GET** /resources/providers/links | List resource-provider accounts linked to the authenticated TMS identity. |
| [**listResourceProviders**](ResourcesApi.md#listresourceproviders) | **GET** /resources/providers | List resource providers, optionally restricting the result to providers already linked by the user. |
| [**resourceProviderCallback**](ResourcesApi.md#resourceprovidercallback) | **GET** /resources/providers/callback | Complete a resource-provider OAuth login and link the account to the TMS identity. |
| [**unlinkResourceProvider**](ResourcesApi.md#unlinkresourceprovider) | **DELETE** /resources/providers/links/{resource_provider_link_id} | Remove a resource-provider account link from the authenticated TMS identity. |



## authorizeResourceProvider

> authorizeResourceProvider(providerId, redirectUrl, state)

Start OAuth authorization for linking an authenticated user\&#39;s resource-provider account.

### Example

```ts
import {
  Configuration,
  ResourcesApi,
} from 'tms-api-ts';
import type { AuthorizeResourceProviderRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new ResourcesApi();

  const body = {
    // string
    providerId: providerId_example,
    // string
    redirectUrl: redirectUrl_example,
    // string (optional)
    state: state_example,
  } satisfies AuthorizeResourceProviderRequest;

  try {
    const data = await api.authorizeResourceProvider(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **providerId** | `string` |  | [Defaults to `undefined`] |
| **redirectUrl** | `string` |  | [Defaults to `undefined`] |
| **state** | `string` |  | [Optional] [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **307** | Redirect to the resource provider\&#39;s authorization endpoint |  -  |
| **400** | Invalid provider or redirect URL |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | Resource-provider authorization could not be started |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getResource

> Set&lt;Resource&gt; getResource(providerId, providerAccountId)

List resources for an account at a resource provider.

### Example

```ts
import {
  Configuration,
  ResourcesApi,
} from 'tms-api-ts';
import type { GetResourceRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new ResourcesApi();

  const body = {
    // string
    providerId: providerId_example,
    // string
    providerAccountId: providerAccountId_example,
  } satisfies GetResourceRequest;

  try {
    const data = await api.getResource(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **providerId** | `string` |  | [Defaults to `undefined`] |
| **providerAccountId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**Set&lt;Resource&gt;**](Resource.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Resources listed |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | The resources could not be listed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listLinkedResourceProviders

> Set&lt;ResourceAccountLink&gt; listLinkedResourceProviders()

List resource-provider accounts linked to the authenticated TMS identity.

### Example

```ts
import {
  Configuration,
  ResourcesApi,
} from 'tms-api-ts';
import type { ListLinkedResourceProvidersRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new ResourcesApi();

  try {
    const data = await api.listLinkedResourceProviders();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**Set&lt;ResourceAccountLink&gt;**](ResourceAccountLink.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Linked resource-provider accounts listed |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | The linked accounts could not be listed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listResourceProviders

> Set&lt;ResourceProvider&gt; listResourceProviders(linkedOnly)

List resource providers, optionally restricting the result to providers already linked by the user.

### Example

```ts
import {
  Configuration,
  ResourcesApi,
} from 'tms-api-ts';
import type { ListResourceProvidersRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new ResourcesApi();

  const body = {
    // boolean (optional)
    linkedOnly: true,
  } satisfies ListResourceProvidersRequest;

  try {
    const data = await api.listResourceProviders(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **linkedOnly** | `boolean` |  | [Optional] [Defaults to `undefined`] |

### Return type

[**Set&lt;ResourceProvider&gt;**](ResourceProvider.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Resource providers listed |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | The resource providers could not be listed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## resourceProviderCallback

> resourceProviderCallback(code, state)

Complete a resource-provider OAuth login and link the account to the TMS identity.

### Example

```ts
import {
  Configuration,
  ResourcesApi,
} from 'tms-api-ts';
import type { ResourceProviderCallbackRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new ResourcesApi();

  const body = {
    // string
    code: code_example,
    // string
    state: state_example,
  } satisfies ResourceProviderCallbackRequest;

  try {
    const data = await api.resourceProviderCallback(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **code** | `string` |  | [Defaults to `undefined`] |
| **state** | `string` |  | [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **307** | Resource-provider account linked and redirected to the validated return URL |  -  |
| **401** | The state cookie is missing or does not match |  -  |
| **500** | The resource-provider login could not be completed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## unlinkResourceProvider

> ResourceAccountLogin unlinkResourceProvider(resourceProviderLinkId)

Remove a resource-provider account link from the authenticated TMS identity.

### Example

```ts
import {
  Configuration,
  ResourcesApi,
} from 'tms-api-ts';
import type { UnlinkResourceProviderRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new ResourcesApi();

  const body = {
    // number
    resourceProviderLinkId: 789,
  } satisfies UnlinkResourceProviderRequest;

  try {
    const data = await api.unlinkResourceProvider(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **resourceProviderLinkId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**ResourceAccountLogin**](ResourceAccountLogin.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Resource-provider account unlinked |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | The resource-provider account could not be unlinked |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

