# WellKnownApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**getJwks**](WellKnownApi.md#getJwks) | **GET** /{client_id}/jwks.json | Return the JSON Web Key Set used to verify TMS tokens issued for a registered client. |
| [**getJwksWithHttpInfo**](WellKnownApi.md#getJwksWithHttpInfo) | **GET** /{client_id}/jwks.json | Return the JSON Web Key Set used to verify TMS tokens issued for a registered client. |
| [**getOpenidConfiguration**](WellKnownApi.md#getOpenidConfiguration) | **GET** /{client_id}/.well-known/openid-configuration | Return this TMS client&#39;s OpenID Connect discovery document. |
| [**getOpenidConfigurationWithHttpInfo**](WellKnownApi.md#getOpenidConfigurationWithHttpInfo) | **GET** /{client_id}/.well-known/openid-configuration | Return this TMS client&#39;s OpenID Connect discovery document. |



## getJwks

> JwkSetResponse getJwks(clientId)

Return the JSON Web Key Set used to verify TMS tokens issued for a registered client.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.WellKnownApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        WellKnownApi apiInstance = new WellKnownApi(defaultClient);
        String clientId = "clientId_example"; // String | 
        try {
            JwkSetResponse result = apiInstance.getJwks(clientId);
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling WellKnownApi#getJwks");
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

[**JwkSetResponse**](JwkSetResponse.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | JSON Web Key Set returned |  -  |
| **400** | The client identifier is not registered |  -  |
| **500** | The JSON Web Key Set could not be returned |  -  |

## getJwksWithHttpInfo

> ApiResponse<JwkSetResponse> getJwksWithHttpInfo(clientId)

Return the JSON Web Key Set used to verify TMS tokens issued for a registered client.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.WellKnownApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        WellKnownApi apiInstance = new WellKnownApi(defaultClient);
        String clientId = "clientId_example"; // String | 
        try {
            ApiResponse<JwkSetResponse> response = apiInstance.getJwksWithHttpInfo(clientId);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling WellKnownApi#getJwks");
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

ApiResponse<[**JwkSetResponse**](JwkSetResponse.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | JSON Web Key Set returned |  -  |
| **400** | The client identifier is not registered |  -  |
| **500** | The JSON Web Key Set could not be returned |  -  |


## getOpenidConfiguration

> OpenidConfiguration getOpenidConfiguration(clientId)

Return this TMS client&#39;s OpenID Connect discovery document.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.WellKnownApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        WellKnownApi apiInstance = new WellKnownApi(defaultClient);
        String clientId = "clientId_example"; // String | 
        try {
            OpenidConfiguration result = apiInstance.getOpenidConfiguration(clientId);
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling WellKnownApi#getOpenidConfiguration");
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

[**OpenidConfiguration**](OpenidConfiguration.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OpenID Connect configuration returned |  -  |
| **500** | The OpenID Connect configuration could not be returned |  -  |

## getOpenidConfigurationWithHttpInfo

> ApiResponse<OpenidConfiguration> getOpenidConfigurationWithHttpInfo(clientId)

Return this TMS client&#39;s OpenID Connect discovery document.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.WellKnownApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        WellKnownApi apiInstance = new WellKnownApi(defaultClient);
        String clientId = "clientId_example"; // String | 
        try {
            ApiResponse<OpenidConfiguration> response = apiInstance.getOpenidConfigurationWithHttpInfo(clientId);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling WellKnownApi#getOpenidConfiguration");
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

ApiResponse<[**OpenidConfiguration**](OpenidConfiguration.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OpenID Connect configuration returned |  -  |
| **500** | The OpenID Connect configuration could not be returned |  -  |

