# OAuthApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**authorizeOauth**](OAuthApi.md#authorizeOauth) | **GET** /oauth2/authorize | Start an OAuth 2.0 authorization-code flow for a registered TMS client. |
| [**authorizeOauthWithHttpInfo**](OAuthApi.md#authorizeOauthWithHttpInfo) | **GET** /oauth2/authorize | Start an OAuth 2.0 authorization-code flow for a registered TMS client. |
| [**createOauthToken**](OAuthApi.md#createOauthToken) | **POST** /oauth2/tokens | Exchange an OAuth authorization code for a TMS access token. |
| [**createOauthTokenWithHttpInfo**](OAuthApi.md#createOauthTokenWithHttpInfo) | **POST** /oauth2/tokens | Exchange an OAuth authorization code for a TMS access token. |
| [**oauthCallback**](OAuthApi.md#oauthCallback) | **GET** /oauth2/callback | Complete the upstream identity-provider callback and redirect the browser to the client. |
| [**oauthCallbackWithHttpInfo**](OAuthApi.md#oauthCallbackWithHttpInfo) | **GET** /oauth2/callback | Complete the upstream identity-provider callback and redirect the browser to the client. |



## authorizeOauth

> void authorizeOauth(responseType, clientId, redirectUri, scope, state, institution)

Start an OAuth 2.0 authorization-code flow for a registered TMS client.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.OAuthApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        OAuthApi apiInstance = new OAuthApi(defaultClient);
        ResponseType responseType = new ResponseType(); // ResponseType | 
        String clientId = "clientId_example"; // String | 
        String redirectUri = "redirectUri_example"; // String | 
        String scope = "scope_example"; // String | 
        String state = "state_example"; // String | 
        String institution = "institution_example"; // String | 
        try {
            apiInstance.authorizeOauth(responseType, clientId, redirectUri, scope, state, institution);
        } catch (ApiException e) {
            System.err.println("Exception when calling OAuthApi#authorizeOauth");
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
| **responseType** | [**ResponseType**](.md)|  | |
| **clientId** | **String**|  | |
| **redirectUri** | **String**|  | |
| **scope** | **String**|  | [optional] |
| **state** | **String**|  | [optional] |
| **institution** | **String**|  | [optional] |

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
| **303** | Redirect to the hosted institution picker or back to the client |  -  |
| **307** | Redirect to the configured login identity provider |  -  |
| **400** | Invalid authorization request or redirect URI |  -  |
| **500** | The authorization request could not be processed |  -  |

## authorizeOauthWithHttpInfo

> ApiResponse<Void> authorizeOauthWithHttpInfo(responseType, clientId, redirectUri, scope, state, institution)

Start an OAuth 2.0 authorization-code flow for a registered TMS client.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.OAuthApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        OAuthApi apiInstance = new OAuthApi(defaultClient);
        ResponseType responseType = new ResponseType(); // ResponseType | 
        String clientId = "clientId_example"; // String | 
        String redirectUri = "redirectUri_example"; // String | 
        String scope = "scope_example"; // String | 
        String state = "state_example"; // String | 
        String institution = "institution_example"; // String | 
        try {
            ApiResponse<Void> response = apiInstance.authorizeOauthWithHttpInfo(responseType, clientId, redirectUri, scope, state, institution);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
        } catch (ApiException e) {
            System.err.println("Exception when calling OAuthApi#authorizeOauth");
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
| **responseType** | [**ResponseType**](.md)|  | |
| **clientId** | **String**|  | |
| **redirectUri** | **String**|  | |
| **scope** | **String**|  | [optional] |
| **state** | **String**|  | [optional] |
| **institution** | **String**|  | [optional] |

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
| **303** | Redirect to the hosted institution picker or back to the client |  -  |
| **307** | Redirect to the configured login identity provider |  -  |
| **400** | Invalid authorization request or redirect URI |  -  |
| **500** | The authorization request could not be processed |  -  |


## createOauthToken

> OAuthTokenResponse createOauthToken(oauthTokenRequest)

Exchange an OAuth authorization code for a TMS access token.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.OAuthApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        OAuthApi apiInstance = new OAuthApi(defaultClient);
        OAuthTokenRequest oauthTokenRequest = new OAuthTokenRequest(); // OAuthTokenRequest | Authorization-code token request
        try {
            OAuthTokenResponse result = apiInstance.createOauthToken(oauthTokenRequest);
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling OAuthApi#createOauthToken");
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
| **oauthTokenRequest** | [**OAuthTokenRequest**](OAuthTokenRequest.md)| Authorization-code token request | |

### Return type

[**OAuthTokenResponse**](OAuthTokenResponse.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Access token issued |  -  |
| **400** | Invalid client, redirect URI, grant type, or authorization code |  -  |
| **500** | The token could not be issued |  -  |

## createOauthTokenWithHttpInfo

> ApiResponse<OAuthTokenResponse> createOauthTokenWithHttpInfo(oauthTokenRequest)

Exchange an OAuth authorization code for a TMS access token.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.OAuthApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        OAuthApi apiInstance = new OAuthApi(defaultClient);
        OAuthTokenRequest oauthTokenRequest = new OAuthTokenRequest(); // OAuthTokenRequest | Authorization-code token request
        try {
            ApiResponse<OAuthTokenResponse> response = apiInstance.createOauthTokenWithHttpInfo(oauthTokenRequest);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling OAuthApi#createOauthToken");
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
| **oauthTokenRequest** | [**OAuthTokenRequest**](OAuthTokenRequest.md)| Authorization-code token request | |

### Return type

ApiResponse<[**OAuthTokenResponse**](OAuthTokenResponse.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Access token issued |  -  |
| **400** | Invalid client, redirect URI, grant type, or authorization code |  -  |
| **500** | The token could not be issued |  -  |


## oauthCallback

> void oauthCallback(code, state, error, errorDescription)

Complete the upstream identity-provider callback and redirect the browser to the client.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.OAuthApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        OAuthApi apiInstance = new OAuthApi(defaultClient);
        String code = "code_example"; // String | Authorization code returned by the identity provider
        String state = "state_example"; // String | State returned by the identity provider
        String error = "error_example"; // String | OAuth error returned by the identity provider
        String errorDescription = "errorDescription_example"; // String | Description of the OAuth error
        try {
            apiInstance.oauthCallback(code, state, error, errorDescription);
        } catch (ApiException e) {
            System.err.println("Exception when calling OAuthApi#oauthCallback");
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
| **code** | **String**| Authorization code returned by the identity provider | [optional] |
| **state** | **String**| State returned by the identity provider | [optional] |
| **error** | **String**| OAuth error returned by the identity provider | [optional] |
| **errorDescription** | **String**| Description of the OAuth error | [optional] |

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
| **303** | Redirect to the client or hosted sign-in page |  -  |
| **400** | Malformed callback query |  -  |

## oauthCallbackWithHttpInfo

> ApiResponse<Void> oauthCallbackWithHttpInfo(code, state, error, errorDescription)

Complete the upstream identity-provider callback and redirect the browser to the client.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.OAuthApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        OAuthApi apiInstance = new OAuthApi(defaultClient);
        String code = "code_example"; // String | Authorization code returned by the identity provider
        String state = "state_example"; // String | State returned by the identity provider
        String error = "error_example"; // String | OAuth error returned by the identity provider
        String errorDescription = "errorDescription_example"; // String | Description of the OAuth error
        try {
            ApiResponse<Void> response = apiInstance.oauthCallbackWithHttpInfo(code, state, error, errorDescription);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
        } catch (ApiException e) {
            System.err.println("Exception when calling OAuthApi#oauthCallback");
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
| **code** | **String**| Authorization code returned by the identity provider | [optional] |
| **state** | **String**| State returned by the identity provider | [optional] |
| **error** | **String**| OAuth error returned by the identity provider | [optional] |
| **errorDescription** | **String**| Description of the OAuth error | [optional] |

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
| **303** | Redirect to the client or hosted sign-in page |  -  |
| **400** | Malformed callback query |  -  |

