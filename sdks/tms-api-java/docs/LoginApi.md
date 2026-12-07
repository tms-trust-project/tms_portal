# LoginApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**listIdentityProviders**](LoginApi.md#listIdentityProviders) | **GET** /login/idps | List identity providers configured for TMS login. |
| [**listIdentityProvidersWithHttpInfo**](LoginApi.md#listIdentityProvidersWithHttpInfo) | **GET** /login/idps | List identity providers configured for TMS login. |
| [**login**](LoginApi.md#login) | **GET** /login | Start a portal login through an approved institution. |
| [**loginWithHttpInfo**](LoginApi.md#loginWithHttpInfo) | **GET** /login | Start a portal login through an approved institution. |
| [**loginCallback**](LoginApi.md#loginCallback) | **GET** /login/callback | Complete a portal login after the identity provider redirects back to TMS. |
| [**loginCallbackWithHttpInfo**](LoginApi.md#loginCallbackWithHttpInfo) | **GET** /login/callback | Complete a portal login after the identity provider redirects back to TMS. |
| [**login_0**](LoginApi.md#login_0) | **POST** /login | Start a portal login through an approved institution. |
| [**login_0WithHttpInfo**](LoginApi.md#login_0WithHttpInfo) | **POST** /login | Start a portal login through an approved institution. |
| [**logout**](LoginApi.md#logout) | **POST** /logout | Revoke the current TMS token, clear its cookie, and start identity-provider logout. |
| [**logoutWithHttpInfo**](LoginApi.md#logoutWithHttpInfo) | **POST** /logout | Revoke the current TMS token, clear its cookie, and start identity-provider logout. |
| [**logoutIdp**](LoginApi.md#logoutIdp) | **GET** /logout/idp | Redirect from Globus logout to the institution&#39;s configured identity-provider logout page. |
| [**logoutIdpWithHttpInfo**](LoginApi.md#logoutIdpWithHttpInfo) | **GET** /logout/idp | Redirect from Globus logout to the institution&#39;s configured identity-provider logout page. |
| [**whoami**](LoginApi.md#whoami) | **GET** /login/whoami | Return identity information from the authenticated user&#39;s TMS token. |
| [**whoamiWithHttpInfo**](LoginApi.md#whoamiWithHttpInfo) | **GET** /login/whoami | Return identity information from the authenticated user&#39;s TMS token. |



## listIdentityProviders

> Set<IdentityProvider> listIdentityProviders()

List identity providers configured for TMS login.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.LoginApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        LoginApi apiInstance = new LoginApi(defaultClient);
        try {
            Set<IdentityProvider> result = apiInstance.listIdentityProviders();
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling LoginApi#listIdentityProviders");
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

[**Set&lt;IdentityProvider&gt;**](IdentityProvider.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Login identity providers listed |  -  |
| **500** | The identity providers could not be listed |  -  |

## listIdentityProvidersWithHttpInfo

> ApiResponse<Set<IdentityProvider>> listIdentityProvidersWithHttpInfo()

List identity providers configured for TMS login.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.LoginApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        LoginApi apiInstance = new LoginApi(defaultClient);
        try {
            ApiResponse<Set<IdentityProvider>> response = apiInstance.listIdentityProvidersWithHttpInfo();
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling LoginApi#listIdentityProviders");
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

ApiResponse<[**Set&lt;IdentityProvider&gt;**](IdentityProvider.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Login identity providers listed |  -  |
| **500** | The identity providers could not be listed |  -  |


## login

> void login(clientName, clientReturnUri, institution, redirectUri)

Start a portal login through an approved institution.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.LoginApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        LoginApi apiInstance = new LoginApi(defaultClient);
        String clientName = "clientName_example"; // String | 
        String clientReturnUri = "clientReturnUri_example"; // String | 
        String institution = "institution_example"; // String | 
        String redirectUri = "redirectUri_example"; // String | 
        try {
            apiInstance.login(clientName, clientReturnUri, institution, redirectUri);
        } catch (ApiException e) {
            System.err.println("Exception when calling LoginApi#login");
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
| **clientName** | **String**|  | [optional] |
| **clientReturnUri** | **String**|  | [optional] |
| **institution** | **String**|  | [optional] |
| **redirectUri** | **String**|  | [optional] |

### Return type


null (empty response body)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/x-www-form-urlencoded
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **303** | Redirect to the hosted sign-in page when the login cannot start |  -  |
| **307** | Redirect to the configured login identity provider |  -  |
| **400** | Invalid login request or redirect URI |  -  |
| **500** | The login could not be started |  -  |

## loginWithHttpInfo

> ApiResponse<Void> loginWithHttpInfo(clientName, clientReturnUri, institution, redirectUri)

Start a portal login through an approved institution.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.LoginApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        LoginApi apiInstance = new LoginApi(defaultClient);
        String clientName = "clientName_example"; // String | 
        String clientReturnUri = "clientReturnUri_example"; // String | 
        String institution = "institution_example"; // String | 
        String redirectUri = "redirectUri_example"; // String | 
        try {
            ApiResponse<Void> response = apiInstance.loginWithHttpInfo(clientName, clientReturnUri, institution, redirectUri);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
        } catch (ApiException e) {
            System.err.println("Exception when calling LoginApi#login");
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
| **clientName** | **String**|  | [optional] |
| **clientReturnUri** | **String**|  | [optional] |
| **institution** | **String**|  | [optional] |
| **redirectUri** | **String**|  | [optional] |

### Return type


ApiResponse<Void>

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/x-www-form-urlencoded
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **303** | Redirect to the hosted sign-in page when the login cannot start |  -  |
| **307** | Redirect to the configured login identity provider |  -  |
| **400** | Invalid login request or redirect URI |  -  |
| **500** | The login could not be started |  -  |


## loginCallback

> void loginCallback(code, state, error, errorDescription)

Complete a portal login after the identity provider redirects back to TMS.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.LoginApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        LoginApi apiInstance = new LoginApi(defaultClient);
        String code = "code_example"; // String | Authorization code returned by the identity provider
        String state = "state_example"; // String | State returned by the identity provider
        String error = "error_example"; // String | OAuth error returned by the identity provider
        String errorDescription = "errorDescription_example"; // String | Description of the OAuth error
        try {
            apiInstance.loginCallback(code, state, error, errorDescription);
        } catch (ApiException e) {
            System.err.println("Exception when calling LoginApi#loginCallback");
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
| **303** | Redirect to the hosted sign-in page after a rejected login |  -  |
| **307** | Redirect to the validated post-login URI |  -  |
| **400** | Malformed callback query |  -  |
| **500** | The callback response could not be created |  -  |

## loginCallbackWithHttpInfo

> ApiResponse<Void> loginCallbackWithHttpInfo(code, state, error, errorDescription)

Complete a portal login after the identity provider redirects back to TMS.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.LoginApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        LoginApi apiInstance = new LoginApi(defaultClient);
        String code = "code_example"; // String | Authorization code returned by the identity provider
        String state = "state_example"; // String | State returned by the identity provider
        String error = "error_example"; // String | OAuth error returned by the identity provider
        String errorDescription = "errorDescription_example"; // String | Description of the OAuth error
        try {
            ApiResponse<Void> response = apiInstance.loginCallbackWithHttpInfo(code, state, error, errorDescription);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
        } catch (ApiException e) {
            System.err.println("Exception when calling LoginApi#loginCallback");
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
| **303** | Redirect to the hosted sign-in page after a rejected login |  -  |
| **307** | Redirect to the validated post-login URI |  -  |
| **400** | Malformed callback query |  -  |
| **500** | The callback response could not be created |  -  |


## login_0

> void login_0(clientName, clientReturnUri, institution, redirectUri)

Start a portal login through an approved institution.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.LoginApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        LoginApi apiInstance = new LoginApi(defaultClient);
        String clientName = "clientName_example"; // String | 
        String clientReturnUri = "clientReturnUri_example"; // String | 
        String institution = "institution_example"; // String | 
        String redirectUri = "redirectUri_example"; // String | 
        try {
            apiInstance.login_0(clientName, clientReturnUri, institution, redirectUri);
        } catch (ApiException e) {
            System.err.println("Exception when calling LoginApi#login_0");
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
| **clientName** | **String**|  | [optional] |
| **clientReturnUri** | **String**|  | [optional] |
| **institution** | **String**|  | [optional] |
| **redirectUri** | **String**|  | [optional] |

### Return type


null (empty response body)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/x-www-form-urlencoded
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **303** | Redirect to the hosted sign-in page when the login cannot start |  -  |
| **307** | Redirect to the configured login identity provider |  -  |
| **400** | Invalid login request or redirect URI |  -  |
| **500** | The login could not be started |  -  |

## login_0WithHttpInfo

> ApiResponse<Void> login_0WithHttpInfo(clientName, clientReturnUri, institution, redirectUri)

Start a portal login through an approved institution.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.LoginApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        LoginApi apiInstance = new LoginApi(defaultClient);
        String clientName = "clientName_example"; // String | 
        String clientReturnUri = "clientReturnUri_example"; // String | 
        String institution = "institution_example"; // String | 
        String redirectUri = "redirectUri_example"; // String | 
        try {
            ApiResponse<Void> response = apiInstance.login_0WithHttpInfo(clientName, clientReturnUri, institution, redirectUri);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
        } catch (ApiException e) {
            System.err.println("Exception when calling LoginApi#login_0");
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
| **clientName** | **String**|  | [optional] |
| **clientReturnUri** | **String**|  | [optional] |
| **institution** | **String**|  | [optional] |
| **redirectUri** | **String**|  | [optional] |

### Return type


ApiResponse<Void>

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/x-www-form-urlencoded
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **303** | Redirect to the hosted sign-in page when the login cannot start |  -  |
| **307** | Redirect to the configured login identity provider |  -  |
| **400** | Invalid login request or redirect URI |  -  |
| **500** | The login could not be started |  -  |


## logout

> void logout(authorization)

Revoke the current TMS token, clear its cookie, and start identity-provider logout.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.LoginApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        LoginApi apiInstance = new LoginApi(defaultClient);
        String authorization = "authorization_example"; // String | Optional TMS bearer token
        try {
            apiInstance.logout(authorization);
        } catch (ApiException e) {
            System.err.println("Exception when calling LoginApi#logout");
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
| **authorization** | **String**| Optional TMS bearer token | [optional] |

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
| **303** | Redirect to the login identity provider&#39;s logout page |  -  |
| **500** | Logout could not be completed |  -  |

## logoutWithHttpInfo

> ApiResponse<Void> logoutWithHttpInfo(authorization)

Revoke the current TMS token, clear its cookie, and start identity-provider logout.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.LoginApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        LoginApi apiInstance = new LoginApi(defaultClient);
        String authorization = "authorization_example"; // String | Optional TMS bearer token
        try {
            ApiResponse<Void> response = apiInstance.logoutWithHttpInfo(authorization);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
        } catch (ApiException e) {
            System.err.println("Exception when calling LoginApi#logout");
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
| **authorization** | **String**| Optional TMS bearer token | [optional] |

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
| **303** | Redirect to the login identity provider&#39;s logout page |  -  |
| **500** | Logout could not be completed |  -  |


## logoutIdp

> void logoutIdp(institution)

Redirect from Globus logout to the institution&#39;s configured identity-provider logout page.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.LoginApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        LoginApi apiInstance = new LoginApi(defaultClient);
        String institution = "institution_example"; // String | 
        try {
            apiInstance.logoutIdp(institution);
        } catch (ApiException e) {
            System.err.println("Exception when calling LoginApi#logoutIdp");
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
| **institution** | **String**|  | |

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
| **303** | Redirect to the institution identity provider&#39;s logout page |  -  |
| **500** | The logout redirect could not be created |  -  |

## logoutIdpWithHttpInfo

> ApiResponse<Void> logoutIdpWithHttpInfo(institution)

Redirect from Globus logout to the institution&#39;s configured identity-provider logout page.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.LoginApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        LoginApi apiInstance = new LoginApi(defaultClient);
        String institution = "institution_example"; // String | 
        try {
            ApiResponse<Void> response = apiInstance.logoutIdpWithHttpInfo(institution);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
        } catch (ApiException e) {
            System.err.println("Exception when calling LoginApi#logoutIdp");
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
| **institution** | **String**|  | |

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
| **303** | Redirect to the institution identity provider&#39;s logout page |  -  |
| **500** | The logout redirect could not be created |  -  |


## whoami

> WhoAmIResponse whoami()

Return identity information from the authenticated user&#39;s TMS token.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.LoginApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        LoginApi apiInstance = new LoginApi(defaultClient);
        try {
            WhoAmIResponse result = apiInstance.whoami();
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling LoginApi#whoami");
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

[**WhoAmIResponse**](WhoAmIResponse.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Authenticated identity returned |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | Identity information could not be returned |  -  |

## whoamiWithHttpInfo

> ApiResponse<WhoAmIResponse> whoamiWithHttpInfo()

Return identity information from the authenticated user&#39;s TMS token.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.LoginApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        LoginApi apiInstance = new LoginApi(defaultClient);
        try {
            ApiResponse<WhoAmIResponse> response = apiInstance.whoamiWithHttpInfo();
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling LoginApi#whoami");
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

ApiResponse<[**WhoAmIResponse**](WhoAmIResponse.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Authenticated identity returned |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | Identity information could not be returned |  -  |

