# WellKnownApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**getJwks**](WellKnownApi.md#getjwks) | **GET** /{client_id}/jwks.json | Return the JSON Web Key Set used to verify TMS tokens issued for a registered client. |
| [**getOpenidConfiguration**](WellKnownApi.md#getopenidconfiguration) | **GET** /{client_id}/.well-known/openid-configuration | Return this TMS client\&#39;s OpenID Connect discovery document. |



## getJwks

> JwkSetResponse getJwks(clientId)

Return the JSON Web Key Set used to verify TMS tokens issued for a registered client.

### Example

```ts
import {
  Configuration,
  WellKnownApi,
} from 'tms-api-ts';
import type { GetJwksRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new WellKnownApi();

  const body = {
    // string
    clientId: clientId_example,
  } satisfies GetJwksRequest;

  try {
    const data = await api.getJwks(body);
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
| **clientId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**JwkSetResponse**](JwkSetResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | JSON Web Key Set returned |  -  |
| **400** | The client identifier is not registered |  -  |
| **500** | The JSON Web Key Set could not be returned |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getOpenidConfiguration

> OpenidConfiguration getOpenidConfiguration(clientId)

Return this TMS client\&#39;s OpenID Connect discovery document.

### Example

```ts
import {
  Configuration,
  WellKnownApi,
} from 'tms-api-ts';
import type { GetOpenidConfigurationRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new WellKnownApi();

  const body = {
    // string
    clientId: clientId_example,
  } satisfies GetOpenidConfigurationRequest;

  try {
    const data = await api.getOpenidConfiguration(body);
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
| **clientId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**OpenidConfiguration**](OpenidConfiguration.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OpenID Connect configuration returned |  -  |
| **500** | The OpenID Connect configuration could not be returned |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

