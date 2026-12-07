# ClientsApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**getClientById**](ClientsApi.md#getClientById) | **GET** /clients/{client_id} | Find a client by its client identifier. |
| [**getClientByIdWithHttpInfo**](ClientsApi.md#getClientByIdWithHttpInfo) | **GET** /clients/{client_id} | Find a client by its client identifier. |
| [**listAllowedRedirectsForClient**](ClientsApi.md#listAllowedRedirectsForClient) | **GET** /clients/{client_id}/allowed-redirects | List all redirect URIs for a client |
| [**listAllowedRedirectsForClientWithHttpInfo**](ClientsApi.md#listAllowedRedirectsForClientWithHttpInfo) | **GET** /clients/{client_id}/allowed-redirects | List all redirect URIs for a client |
| [**listClients**](ClientsApi.md#listClients) | **GET** /clients | List all clients |
| [**listClientsWithHttpInfo**](ClientsApi.md#listClientsWithHttpInfo) | **GET** /clients | List all clients |



## getClientById

> ClientDetails getClientById(clientId)

Find a client by its client identifier.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ClientsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ClientsApi apiInstance = new ClientsApi(defaultClient);
        String clientId = "clientId_example"; // String | 
        try {
            ClientDetails result = apiInstance.getClientById(clientId);
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling ClientsApi#getClientById");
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
| **clientId** | **String**|  | |

### Return type

[**ClientDetails**](ClientDetails.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Client found |  -  |
| **404** | Client not found |  -  |
| **500** | Internal error |  -  |

## getClientByIdWithHttpInfo

> ApiResponse<ClientDetails> getClientByIdWithHttpInfo(clientId)

Find a client by its client identifier.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ClientsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ClientsApi apiInstance = new ClientsApi(defaultClient);
        String clientId = "clientId_example"; // String | 
        try {
            ApiResponse<ClientDetails> response = apiInstance.getClientByIdWithHttpInfo(clientId);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling ClientsApi#getClientById");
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
| **clientId** | **String**|  | |

### Return type

ApiResponse<[**ClientDetails**](ClientDetails.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Client found |  -  |
| **404** | Client not found |  -  |
| **500** | Internal error |  -  |


## listAllowedRedirectsForClient

> List<AllowedRedirect> listAllowedRedirectsForClient(clientId)

List all redirect URIs for a client

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ClientsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ClientsApi apiInstance = new ClientsApi(defaultClient);
        String clientId = "clientId_example"; // String | 
        try {
            List<AllowedRedirect> result = apiInstance.listAllowedRedirectsForClient(clientId);
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling ClientsApi#listAllowedRedirectsForClient");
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
| **clientId** | **String**|  | |

### Return type

[**List&lt;AllowedRedirect&gt;**](AllowedRedirect.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Allowed Redirects listed |  -  |
| **500** | Internal error |  -  |

## listAllowedRedirectsForClientWithHttpInfo

> ApiResponse<List<AllowedRedirect>> listAllowedRedirectsForClientWithHttpInfo(clientId)

List all redirect URIs for a client

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ClientsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ClientsApi apiInstance = new ClientsApi(defaultClient);
        String clientId = "clientId_example"; // String | 
        try {
            ApiResponse<List<AllowedRedirect>> response = apiInstance.listAllowedRedirectsForClientWithHttpInfo(clientId);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling ClientsApi#listAllowedRedirectsForClient");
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
| **clientId** | **String**|  | |

### Return type

ApiResponse<[**List&lt;AllowedRedirect&gt;**](AllowedRedirect.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Allowed Redirects listed |  -  |
| **500** | Internal error |  -  |


## listClients

> List<Client> listClients()

List all clients

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ClientsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ClientsApi apiInstance = new ClientsApi(defaultClient);
        try {
            List<Client> result = apiInstance.listClients();
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling ClientsApi#listClients");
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

[**List&lt;Client&gt;**](Client.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Clients listed |  -  |
| **500** | Internal error |  -  |

## listClientsWithHttpInfo

> ApiResponse<List<Client>> listClientsWithHttpInfo()

List all clients

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ClientsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ClientsApi apiInstance = new ClientsApi(defaultClient);
        try {
            ApiResponse<List<Client>> response = apiInstance.listClientsWithHttpInfo();
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling ClientsApi#listClients");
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

ApiResponse<[**List&lt;Client&gt;**](Client.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Clients listed |  -  |
| **500** | Internal error |  -  |

