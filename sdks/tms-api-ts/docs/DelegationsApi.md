# DelegationsApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**addDelegation**](DelegationsApi.md#adddelegation) | **POST** /delegations | Create a delegation after verifying that the authenticated user recently logged in to the requested resource provider. |
| [**deleteDelegation**](DelegationsApi.md#deletedelegation) | **DELETE** /delegations/{client_name}/{delegation_id} | Deletes the specified delegation for the |
| [**listDelegations**](DelegationsApi.md#listdelegations) | **GET** /delegations | List all the delegations issued by the the requesting client and tms identity |
| [**listDelegationsByClientId**](DelegationsApi.md#listdelegationsbyclientid) | **GET** /delegations/{client_name} | List all the delegations issued for a tms identity by the client identifier provided in the request. Normal clients can only list their own delegations. The TMS client can list delegations for any client. |



## addDelegation

> AddDelegationResponse addDelegation(addDelegationRequestBody)

Create a delegation after verifying that the authenticated user recently logged in to the requested resource provider.

### Example

```ts
import {
  Configuration,
  DelegationsApi,
} from 'tms-api-ts';
import type { AddDelegationRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new DelegationsApi();

  const body = {
    // AddDelegationRequestBody | The client and resource-provider account receiving delegated access
    addDelegationRequestBody: ...,
  } satisfies AddDelegationRequest;

  try {
    const data = await api.addDelegation(body);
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
| **addDelegationRequestBody** | [AddDelegationRequestBody](AddDelegationRequestBody.md) | The client and resource-provider account receiving delegated access | |

### Return type

[**AddDelegationResponse**](AddDelegationResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Delegation created |  -  |
| **401** | The client is not authorized or the resource-provider login is stale |  -  |
| **500** | The delegation could not be created |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteDelegation

> Array&lt;Delegation&gt; deleteDelegation(delegationId, clientName)

Deletes the specified delegation for the

### Example

```ts
import {
  Configuration,
  DelegationsApi,
} from 'tms-api-ts';
import type { DeleteDelegationRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new DelegationsApi();

  const body = {
    // number
    delegationId: 56,
    // string
    clientName: clientName_example,
  } satisfies DeleteDelegationRequest;

  try {
    const data = await api.deleteDelegation(body);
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
| **delegationId** | `number` |  | [Defaults to `undefined`] |
| **clientName** | `string` |  | [Defaults to `undefined`] |

### Return type

[**Array&lt;Delegation&gt;**](Delegation.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Delegation created |  -  |
| **401** | Unauthorized |  -  |
| **500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listDelegations

> Array&lt;Delegation&gt; listDelegations()

List all the delegations issued by the the requesting client and tms identity

### Example

```ts
import {
  Configuration,
  DelegationsApi,
} from 'tms-api-ts';
import type { ListDelegationsRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new DelegationsApi();

  try {
    const data = await api.listDelegations();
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

[**Array&lt;Delegation&gt;**](Delegation.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Delegations listed |  -  |
| **500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listDelegationsByClientId

> Array&lt;Delegation&gt; listDelegationsByClientId(clientName)

List all the delegations issued for a tms identity by the client identifier provided in the request. Normal clients can only list their own delegations. The TMS client can list delegations for any client.

### Example

```ts
import {
  Configuration,
  DelegationsApi,
} from 'tms-api-ts';
import type { ListDelegationsByClientIdRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new DelegationsApi();

  const body = {
    // string
    clientName: clientName_example,
  } satisfies ListDelegationsByClientIdRequest;

  try {
    const data = await api.listDelegationsByClientId(body);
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
| **clientName** | `string` |  | [Defaults to `undefined`] |

### Return type

[**Array&lt;Delegation&gt;**](Delegation.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Delegation created |  -  |
| **401** | Unauthorized |  -  |
| **500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

