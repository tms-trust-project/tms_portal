# DelegationsApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**addDelegation**](DelegationsApi.md#addDelegation) | **POST** /delegations | Create a delegation after verifying that the authenticated user recently logged in to the requested resource provider. |
| [**addDelegationWithHttpInfo**](DelegationsApi.md#addDelegationWithHttpInfo) | **POST** /delegations | Create a delegation after verifying that the authenticated user recently logged in to the requested resource provider. |
| [**deleteDelegation**](DelegationsApi.md#deleteDelegation) | **DELETE** /delegations/{client_name}/{delegation_id} | Deletes the specified delegation for the |
| [**deleteDelegationWithHttpInfo**](DelegationsApi.md#deleteDelegationWithHttpInfo) | **DELETE** /delegations/{client_name}/{delegation_id} | Deletes the specified delegation for the |
| [**listDelegations**](DelegationsApi.md#listDelegations) | **GET** /delegations | List all the delegations issued by the the requesting client and tms identity |
| [**listDelegationsWithHttpInfo**](DelegationsApi.md#listDelegationsWithHttpInfo) | **GET** /delegations | List all the delegations issued by the the requesting client and tms identity |
| [**listDelegationsByClientId**](DelegationsApi.md#listDelegationsByClientId) | **GET** /delegations/{client_name} | List all the delegations issued for a tms identity by the client identifier provided in the request. Normal clients can only list their own delegations. The TMS client can list delegations for any client. |
| [**listDelegationsByClientIdWithHttpInfo**](DelegationsApi.md#listDelegationsByClientIdWithHttpInfo) | **GET** /delegations/{client_name} | List all the delegations issued for a tms identity by the client identifier provided in the request. Normal clients can only list their own delegations. The TMS client can list delegations for any client. |



## addDelegation

> AddDelegationResponse addDelegation(addDelegationRequestBody)

Create a delegation after verifying that the authenticated user recently logged in to the requested resource provider.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.DelegationsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        DelegationsApi apiInstance = new DelegationsApi(defaultClient);
        AddDelegationRequestBody addDelegationRequestBody = new AddDelegationRequestBody(); // AddDelegationRequestBody | The client and resource-provider account receiving delegated access
        try {
            AddDelegationResponse result = apiInstance.addDelegation(addDelegationRequestBody);
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling DelegationsApi#addDelegation");
            System.err.println("Status code: " + e.getCode());
            System.err.println("Reason: " + e.getResponseBody());
            System.err.println("Response headers: " + e.getResponseHeaders());
            e.printStackTrace();
        }
    }
}
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **addDelegationRequestBody** | [**AddDelegationRequestBody**](AddDelegationRequestBody.md)| The client and resource-provider account receiving delegated access | |

### Return type

[**AddDelegationResponse**](AddDelegationResponse.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Delegation created |  -  |
| **401** | The client is not authorized or the resource-provider login is stale |  -  |
| **500** | The delegation could not be created |  -  |

## addDelegationWithHttpInfo

> ApiResponse<AddDelegationResponse> addDelegationWithHttpInfo(addDelegationRequestBody)

Create a delegation after verifying that the authenticated user recently logged in to the requested resource provider.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.DelegationsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        DelegationsApi apiInstance = new DelegationsApi(defaultClient);
        AddDelegationRequestBody addDelegationRequestBody = new AddDelegationRequestBody(); // AddDelegationRequestBody | The client and resource-provider account receiving delegated access
        try {
            ApiResponse<AddDelegationResponse> response = apiInstance.addDelegationWithHttpInfo(addDelegationRequestBody);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling DelegationsApi#addDelegation");
            System.err.println("Status code: " + e.getCode());
            System.err.println("Response headers: " + e.getResponseHeaders());
            System.err.println("Reason: " + e.getResponseBody());
            e.printStackTrace();
        }
    }
}
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **addDelegationRequestBody** | [**AddDelegationRequestBody**](AddDelegationRequestBody.md)| The client and resource-provider account receiving delegated access | |

### Return type

ApiResponse<[**AddDelegationResponse**](AddDelegationResponse.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Delegation created |  -  |
| **401** | The client is not authorized or the resource-provider login is stale |  -  |
| **500** | The delegation could not be created |  -  |


## deleteDelegation

> List<Delegation> deleteDelegation(delegationId, clientName)

Deletes the specified delegation for the

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.DelegationsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        DelegationsApi apiInstance = new DelegationsApi(defaultClient);
        Integer delegationId = 56; // Integer | 
        String clientName = "clientName_example"; // String | 
        try {
            List<Delegation> result = apiInstance.deleteDelegation(delegationId, clientName);
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling DelegationsApi#deleteDelegation");
            System.err.println("Status code: " + e.getCode());
            System.err.println("Reason: " + e.getResponseBody());
            System.err.println("Response headers: " + e.getResponseHeaders());
            e.printStackTrace();
        }
    }
}
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **delegationId** | **Integer**|  | |
| **clientName** | **String**|  | |

### Return type

[**List&lt;Delegation&gt;**](Delegation.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Delegation created |  -  |
| **401** | Unauthorized |  -  |
| **500** | Internal error |  -  |

## deleteDelegationWithHttpInfo

> ApiResponse<List<Delegation>> deleteDelegationWithHttpInfo(delegationId, clientName)

Deletes the specified delegation for the

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.DelegationsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        DelegationsApi apiInstance = new DelegationsApi(defaultClient);
        Integer delegationId = 56; // Integer | 
        String clientName = "clientName_example"; // String | 
        try {
            ApiResponse<List<Delegation>> response = apiInstance.deleteDelegationWithHttpInfo(delegationId, clientName);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling DelegationsApi#deleteDelegation");
            System.err.println("Status code: " + e.getCode());
            System.err.println("Response headers: " + e.getResponseHeaders());
            System.err.println("Reason: " + e.getResponseBody());
            e.printStackTrace();
        }
    }
}
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **delegationId** | **Integer**|  | |
| **clientName** | **String**|  | |

### Return type

ApiResponse<[**List&lt;Delegation&gt;**](Delegation.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Delegation created |  -  |
| **401** | Unauthorized |  -  |
| **500** | Internal error |  -  |


## listDelegations

> List<Delegation> listDelegations()

List all the delegations issued by the the requesting client and tms identity

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.DelegationsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        DelegationsApi apiInstance = new DelegationsApi(defaultClient);
        try {
            List<Delegation> result = apiInstance.listDelegations();
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling DelegationsApi#listDelegations");
            System.err.println("Status code: " + e.getCode());
            System.err.println("Reason: " + e.getResponseBody());
            System.err.println("Response headers: " + e.getResponseHeaders());
            e.printStackTrace();
        }
    }
}
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**List&lt;Delegation&gt;**](Delegation.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Delegations listed |  -  |
| **500** | Internal error |  -  |

## listDelegationsWithHttpInfo

> ApiResponse<List<Delegation>> listDelegationsWithHttpInfo()

List all the delegations issued by the the requesting client and tms identity

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.DelegationsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        DelegationsApi apiInstance = new DelegationsApi(defaultClient);
        try {
            ApiResponse<List<Delegation>> response = apiInstance.listDelegationsWithHttpInfo();
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling DelegationsApi#listDelegations");
            System.err.println("Status code: " + e.getCode());
            System.err.println("Response headers: " + e.getResponseHeaders());
            System.err.println("Reason: " + e.getResponseBody());
            e.printStackTrace();
        }
    }
}
```

### Parameters

This endpoint does not need any parameter.

### Return type

ApiResponse<[**List&lt;Delegation&gt;**](Delegation.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Delegations listed |  -  |
| **500** | Internal error |  -  |


## listDelegationsByClientId

> List<Delegation> listDelegationsByClientId(clientName)

List all the delegations issued for a tms identity by the client identifier provided in the request. Normal clients can only list their own delegations. The TMS client can list delegations for any client.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.DelegationsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        DelegationsApi apiInstance = new DelegationsApi(defaultClient);
        String clientName = "clientName_example"; // String | 
        try {
            List<Delegation> result = apiInstance.listDelegationsByClientId(clientName);
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling DelegationsApi#listDelegationsByClientId");
            System.err.println("Status code: " + e.getCode());
            System.err.println("Reason: " + e.getResponseBody());
            System.err.println("Response headers: " + e.getResponseHeaders());
            e.printStackTrace();
        }
    }
}
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **clientName** | **String**|  | |

### Return type

[**List&lt;Delegation&gt;**](Delegation.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Delegation created |  -  |
| **401** | Unauthorized |  -  |
| **500** | Internal error |  -  |

## listDelegationsByClientIdWithHttpInfo

> ApiResponse<List<Delegation>> listDelegationsByClientIdWithHttpInfo(clientName)

List all the delegations issued for a tms identity by the client identifier provided in the request. Normal clients can only list their own delegations. The TMS client can list delegations for any client.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.DelegationsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        DelegationsApi apiInstance = new DelegationsApi(defaultClient);
        String clientName = "clientName_example"; // String | 
        try {
            ApiResponse<List<Delegation>> response = apiInstance.listDelegationsByClientIdWithHttpInfo(clientName);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling DelegationsApi#listDelegationsByClientId");
            System.err.println("Status code: " + e.getCode());
            System.err.println("Response headers: " + e.getResponseHeaders());
            System.err.println("Reason: " + e.getResponseBody());
            e.printStackTrace();
        }
    }
}
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **clientName** | **String**|  | |

### Return type

ApiResponse<[**List&lt;Delegation&gt;**](Delegation.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Delegation created |  -  |
| **401** | Unauthorized |  -  |
| **500** | Internal error |  -  |

