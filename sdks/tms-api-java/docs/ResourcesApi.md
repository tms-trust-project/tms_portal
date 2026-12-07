# ResourcesApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**authorizeResourceProvider**](ResourcesApi.md#authorizeResourceProvider) | **GET** /resources/providers/authorize | Start OAuth authorization for linking an authenticated user&#39;s resource-provider account. |
| [**authorizeResourceProviderWithHttpInfo**](ResourcesApi.md#authorizeResourceProviderWithHttpInfo) | **GET** /resources/providers/authorize | Start OAuth authorization for linking an authenticated user&#39;s resource-provider account. |
| [**getResource**](ResourcesApi.md#getResource) | **GET** /resources/{provider_id}/{provider_account_id} | List resources for an account at a resource provider. |
| [**getResourceWithHttpInfo**](ResourcesApi.md#getResourceWithHttpInfo) | **GET** /resources/{provider_id}/{provider_account_id} | List resources for an account at a resource provider. |
| [**listLinkedResourceProviders**](ResourcesApi.md#listLinkedResourceProviders) | **GET** /resources/providers/links | List resource-provider accounts linked to the authenticated TMS identity. |
| [**listLinkedResourceProvidersWithHttpInfo**](ResourcesApi.md#listLinkedResourceProvidersWithHttpInfo) | **GET** /resources/providers/links | List resource-provider accounts linked to the authenticated TMS identity. |
| [**listResourceProviders**](ResourcesApi.md#listResourceProviders) | **GET** /resources/providers | List resource providers, optionally restricting the result to providers already linked by the user. |
| [**listResourceProvidersWithHttpInfo**](ResourcesApi.md#listResourceProvidersWithHttpInfo) | **GET** /resources/providers | List resource providers, optionally restricting the result to providers already linked by the user. |
| [**resourceProviderCallback**](ResourcesApi.md#resourceProviderCallback) | **GET** /resources/providers/callback | Complete a resource-provider OAuth login and link the account to the TMS identity. |
| [**resourceProviderCallbackWithHttpInfo**](ResourcesApi.md#resourceProviderCallbackWithHttpInfo) | **GET** /resources/providers/callback | Complete a resource-provider OAuth login and link the account to the TMS identity. |
| [**unlinkResourceProvider**](ResourcesApi.md#unlinkResourceProvider) | **DELETE** /resources/providers/links/{resource_provider_link_id} | Remove a resource-provider account link from the authenticated TMS identity. |
| [**unlinkResourceProviderWithHttpInfo**](ResourcesApi.md#unlinkResourceProviderWithHttpInfo) | **DELETE** /resources/providers/links/{resource_provider_link_id} | Remove a resource-provider account link from the authenticated TMS identity. |



## authorizeResourceProvider

> void authorizeResourceProvider(providerId, redirectUrl, state)

Start OAuth authorization for linking an authenticated user&#39;s resource-provider account.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ResourcesApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ResourcesApi apiInstance = new ResourcesApi(defaultClient);
        String providerId = "providerId_example"; // String | 
        String redirectUrl = "redirectUrl_example"; // String | 
        String state = "state_example"; // String | 
        try {
            apiInstance.authorizeResourceProvider(providerId, redirectUrl, state);
        } catch (ApiException e) {
            System.err.println("Exception when calling ResourcesApi#authorizeResourceProvider");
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
| **providerId** | **String**|  | |
| **redirectUrl** | **String**|  | |
| **state** | **String**|  | [optional] |

### Return type


null (empty response body)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **307** | Redirect to the resource provider&#39;s authorization endpoint |  -  |
| **400** | Invalid provider or redirect URL |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | Resource-provider authorization could not be started |  -  |

## authorizeResourceProviderWithHttpInfo

> ApiResponse<Void> authorizeResourceProviderWithHttpInfo(providerId, redirectUrl, state)

Start OAuth authorization for linking an authenticated user&#39;s resource-provider account.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ResourcesApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ResourcesApi apiInstance = new ResourcesApi(defaultClient);
        String providerId = "providerId_example"; // String | 
        String redirectUrl = "redirectUrl_example"; // String | 
        String state = "state_example"; // String | 
        try {
            ApiResponse<Void> response = apiInstance.authorizeResourceProviderWithHttpInfo(providerId, redirectUrl, state);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
        } catch (ApiException e) {
            System.err.println("Exception when calling ResourcesApi#authorizeResourceProvider");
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
| **providerId** | **String**|  | |
| **redirectUrl** | **String**|  | |
| **state** | **String**|  | [optional] |

### Return type


ApiResponse<Void>

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **307** | Redirect to the resource provider&#39;s authorization endpoint |  -  |
| **400** | Invalid provider or redirect URL |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | Resource-provider authorization could not be started |  -  |


## getResource

> Set<Resource> getResource(providerId, providerAccountId)

List resources for an account at a resource provider.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ResourcesApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ResourcesApi apiInstance = new ResourcesApi(defaultClient);
        String providerId = "providerId_example"; // String | 
        String providerAccountId = "providerAccountId_example"; // String | 
        try {
            Set<Resource> result = apiInstance.getResource(providerId, providerAccountId);
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling ResourcesApi#getResource");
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
| **providerId** | **String**|  | |
| **providerAccountId** | **String**|  | |

### Return type

[**Set&lt;Resource&gt;**](Resource.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Resources listed |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | The resources could not be listed |  -  |

## getResourceWithHttpInfo

> ApiResponse<Set<Resource>> getResourceWithHttpInfo(providerId, providerAccountId)

List resources for an account at a resource provider.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ResourcesApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ResourcesApi apiInstance = new ResourcesApi(defaultClient);
        String providerId = "providerId_example"; // String | 
        String providerAccountId = "providerAccountId_example"; // String | 
        try {
            ApiResponse<Set<Resource>> response = apiInstance.getResourceWithHttpInfo(providerId, providerAccountId);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling ResourcesApi#getResource");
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
| **providerId** | **String**|  | |
| **providerAccountId** | **String**|  | |

### Return type

ApiResponse<[**Set&lt;Resource&gt;**](Resource.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Resources listed |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | The resources could not be listed |  -  |


## listLinkedResourceProviders

> Set<ResourceAccountLink> listLinkedResourceProviders()

List resource-provider accounts linked to the authenticated TMS identity.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ResourcesApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ResourcesApi apiInstance = new ResourcesApi(defaultClient);
        try {
            Set<ResourceAccountLink> result = apiInstance.listLinkedResourceProviders();
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling ResourcesApi#listLinkedResourceProviders");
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

[**Set&lt;ResourceAccountLink&gt;**](ResourceAccountLink.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Linked resource-provider accounts listed |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | The linked accounts could not be listed |  -  |

## listLinkedResourceProvidersWithHttpInfo

> ApiResponse<Set<ResourceAccountLink>> listLinkedResourceProvidersWithHttpInfo()

List resource-provider accounts linked to the authenticated TMS identity.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ResourcesApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ResourcesApi apiInstance = new ResourcesApi(defaultClient);
        try {
            ApiResponse<Set<ResourceAccountLink>> response = apiInstance.listLinkedResourceProvidersWithHttpInfo();
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling ResourcesApi#listLinkedResourceProviders");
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

ApiResponse<[**Set&lt;ResourceAccountLink&gt;**](ResourceAccountLink.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Linked resource-provider accounts listed |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | The linked accounts could not be listed |  -  |


## listResourceProviders

> Set<ResourceProvider> listResourceProviders(linkedOnly)

List resource providers, optionally restricting the result to providers already linked by the user.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ResourcesApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ResourcesApi apiInstance = new ResourcesApi(defaultClient);
        Boolean linkedOnly = true; // Boolean | 
        try {
            Set<ResourceProvider> result = apiInstance.listResourceProviders(linkedOnly);
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling ResourcesApi#listResourceProviders");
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
| **linkedOnly** | **Boolean**|  | [optional] |

### Return type

[**Set&lt;ResourceProvider&gt;**](ResourceProvider.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Resource providers listed |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | The resource providers could not be listed |  -  |

## listResourceProvidersWithHttpInfo

> ApiResponse<Set<ResourceProvider>> listResourceProvidersWithHttpInfo(linkedOnly)

List resource providers, optionally restricting the result to providers already linked by the user.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ResourcesApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ResourcesApi apiInstance = new ResourcesApi(defaultClient);
        Boolean linkedOnly = true; // Boolean | 
        try {
            ApiResponse<Set<ResourceProvider>> response = apiInstance.listResourceProvidersWithHttpInfo(linkedOnly);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling ResourcesApi#listResourceProviders");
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
| **linkedOnly** | **Boolean**|  | [optional] |

### Return type

ApiResponse<[**Set&lt;ResourceProvider&gt;**](ResourceProvider.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Resource providers listed |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | The resource providers could not be listed |  -  |


## resourceProviderCallback

> void resourceProviderCallback(code, state)

Complete a resource-provider OAuth login and link the account to the TMS identity.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ResourcesApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ResourcesApi apiInstance = new ResourcesApi(defaultClient);
        String code = "code_example"; // String | 
        String state = "state_example"; // String | 
        try {
            apiInstance.resourceProviderCallback(code, state);
        } catch (ApiException e) {
            System.err.println("Exception when calling ResourcesApi#resourceProviderCallback");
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
| **code** | **String**|  | |
| **state** | **String**|  | |

### Return type


null (empty response body)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **307** | Resource-provider account linked and redirected to the validated return URL |  -  |
| **401** | The state cookie is missing or does not match |  -  |
| **500** | The resource-provider login could not be completed |  -  |

## resourceProviderCallbackWithHttpInfo

> ApiResponse<Void> resourceProviderCallbackWithHttpInfo(code, state)

Complete a resource-provider OAuth login and link the account to the TMS identity.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ResourcesApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ResourcesApi apiInstance = new ResourcesApi(defaultClient);
        String code = "code_example"; // String | 
        String state = "state_example"; // String | 
        try {
            ApiResponse<Void> response = apiInstance.resourceProviderCallbackWithHttpInfo(code, state);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
        } catch (ApiException e) {
            System.err.println("Exception when calling ResourcesApi#resourceProviderCallback");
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
| **code** | **String**|  | |
| **state** | **String**|  | |

### Return type


ApiResponse<Void>

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **307** | Resource-provider account linked and redirected to the validated return URL |  -  |
| **401** | The state cookie is missing or does not match |  -  |
| **500** | The resource-provider login could not be completed |  -  |


## unlinkResourceProvider

> ResourceAccountLogin unlinkResourceProvider(resourceProviderLinkId)

Remove a resource-provider account link from the authenticated TMS identity.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ResourcesApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ResourcesApi apiInstance = new ResourcesApi(defaultClient);
        Long resourceProviderLinkId = 56L; // Long | 
        try {
            ResourceAccountLogin result = apiInstance.unlinkResourceProvider(resourceProviderLinkId);
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling ResourcesApi#unlinkResourceProvider");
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
| **resourceProviderLinkId** | **Long**|  | |

### Return type

[**ResourceAccountLogin**](ResourceAccountLogin.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Resource-provider account unlinked |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | The resource-provider account could not be unlinked |  -  |

## unlinkResourceProviderWithHttpInfo

> ApiResponse<ResourceAccountLogin> unlinkResourceProviderWithHttpInfo(resourceProviderLinkId)

Remove a resource-provider account link from the authenticated TMS identity.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.ResourcesApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        ResourcesApi apiInstance = new ResourcesApi(defaultClient);
        Long resourceProviderLinkId = 56L; // Long | 
        try {
            ApiResponse<ResourceAccountLogin> response = apiInstance.unlinkResourceProviderWithHttpInfo(resourceProviderLinkId);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling ResourcesApi#unlinkResourceProvider");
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
| **resourceProviderLinkId** | **Long**|  | |

### Return type

ApiResponse<[**ResourceAccountLogin**](ResourceAccountLogin.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Resource-provider account unlinked |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | The resource-provider account could not be unlinked |  -  |

