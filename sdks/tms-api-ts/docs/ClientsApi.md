# ClientsApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**getClientById**](ClientsApi.md#getclientbyid) | **GET** /clients/{client_id} | Find a client by its client identifier. |
| [**listAllowedRedirectsForClient**](ClientsApi.md#listallowedredirectsforclient) | **GET** /clients/{client_id}/allowed-redirects | List all redirect URIs for a client |
| [**listClients**](ClientsApi.md#listclients) | **GET** /clients | List all clients |



## getClientById

> ClientDetails getClientById(clientId)

Find a client by its client identifier.

### Example

```ts
import {
  Configuration,
  ClientsApi,
} from 'tms-api-ts';
import type { GetClientByIdRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new ClientsApi();

  const body = {
    // string
    clientId: clientId_example,
  } satisfies GetClientByIdRequest;

  try {
    const data = await api.getClientById(body);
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

[**ClientDetails**](ClientDetails.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Client found |  -  |
| **404** | Client not found |  -  |
| **500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listAllowedRedirectsForClient

> Array&lt;AllowedRedirect&gt; listAllowedRedirectsForClient(clientId)

List all redirect URIs for a client

### Example

```ts
import {
  Configuration,
  ClientsApi,
} from 'tms-api-ts';
import type { ListAllowedRedirectsForClientRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new ClientsApi();

  const body = {
    // string
    clientId: clientId_example,
  } satisfies ListAllowedRedirectsForClientRequest;

  try {
    const data = await api.listAllowedRedirectsForClient(body);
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

[**Array&lt;AllowedRedirect&gt;**](AllowedRedirect.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Allowed Redirects listed |  -  |
| **500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listClients

> Array&lt;Client&gt; listClients()

List all clients

### Example

```ts
import {
  Configuration,
  ClientsApi,
} from 'tms-api-ts';
import type { ListClientsRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new ClientsApi();

  try {
    const data = await api.listClients();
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

[**Array&lt;Client&gt;**](Client.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Clients listed |  -  |
| **500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

