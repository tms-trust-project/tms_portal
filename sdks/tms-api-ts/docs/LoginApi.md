# LoginApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**listIdentityProviders**](LoginApi.md#listidentityproviders) | **GET** /login/idps | List identity providers configured for TMS login. |
| [**login**](LoginApi.md#login) | **GET** /login | Start a portal login through an approved institution. |
| [**loginCallback**](LoginApi.md#logincallback) | **GET** /login/callback | Complete a portal login after the identity provider redirects back to TMS. |
| [**login_0**](LoginApi.md#login_0) | **POST** /login | Start a portal login through an approved institution. |
| [**logout**](LoginApi.md#logout) | **POST** /logout | Revoke the current TMS token, clear its cookie, and start identity-provider logout. |
| [**logoutIdp**](LoginApi.md#logoutidp) | **GET** /logout/idp | Redirect from Globus logout to the institution\&#39;s configured identity-provider logout page. |
| [**whoami**](LoginApi.md#whoami) | **GET** /login/whoami | Return identity information from the authenticated user\&#39;s TMS token. |



## listIdentityProviders

> Set&lt;IdentityProvider&gt; listIdentityProviders()

List identity providers configured for TMS login.

### Example

```ts
import {
  Configuration,
  LoginApi,
} from 'tms-api-ts';
import type { ListIdentityProvidersRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new LoginApi();

  try {
    const data = await api.listIdentityProviders();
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

[**Set&lt;IdentityProvider&gt;**](IdentityProvider.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Login identity providers listed |  -  |
| **500** | The identity providers could not be listed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## login

> login(clientName, clientReturnUri, institution, redirectUri)

Start a portal login through an approved institution.

### Example

```ts
import {
  Configuration,
  LoginApi,
} from 'tms-api-ts';
import type { LoginRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new LoginApi();

  const body = {
    // string (optional)
    clientName: clientName_example,
    // string (optional)
    clientReturnUri: clientReturnUri_example,
    // string (optional)
    institution: institution_example,
    // string (optional)
    redirectUri: redirectUri_example,
  } satisfies LoginRequest;

  try {
    const data = await api.login(body);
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
| **clientName** | `string` |  | [Optional] [Defaults to `undefined`] |
| **clientReturnUri** | `string` |  | [Optional] [Defaults to `undefined`] |
| **institution** | `string` |  | [Optional] [Defaults to `undefined`] |
| **redirectUri** | `string` |  | [Optional] [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/x-www-form-urlencoded`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **303** | Redirect to the hosted sign-in page when the login cannot start |  -  |
| **307** | Redirect to the configured login identity provider |  -  |
| **400** | Invalid login request or redirect URI |  -  |
| **500** | The login could not be started |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## loginCallback

> loginCallback(code, state, error, errorDescription)

Complete a portal login after the identity provider redirects back to TMS.

### Example

```ts
import {
  Configuration,
  LoginApi,
} from 'tms-api-ts';
import type { LoginCallbackRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new LoginApi();

  const body = {
    // string | Authorization code returned by the identity provider (optional)
    code: code_example,
    // string | State returned by the identity provider (optional)
    state: state_example,
    // string | OAuth error returned by the identity provider (optional)
    error: error_example,
    // string | Description of the OAuth error (optional)
    errorDescription: errorDescription_example,
  } satisfies LoginCallbackRequest;

  try {
    const data = await api.loginCallback(body);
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
| **code** | `string` | Authorization code returned by the identity provider | [Optional] [Defaults to `undefined`] |
| **state** | `string` | State returned by the identity provider | [Optional] [Defaults to `undefined`] |
| **error** | `string` | OAuth error returned by the identity provider | [Optional] [Defaults to `undefined`] |
| **errorDescription** | `string` | Description of the OAuth error | [Optional] [Defaults to `undefined`] |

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
| **303** | Redirect to the hosted sign-in page after a rejected login |  -  |
| **307** | Redirect to the validated post-login URI |  -  |
| **400** | Malformed callback query |  -  |
| **500** | The callback response could not be created |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## login_0

> login_0(clientName, clientReturnUri, institution, redirectUri)

Start a portal login through an approved institution.

### Example

```ts
import {
  Configuration,
  LoginApi,
} from 'tms-api-ts';
import type { Login0Request } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new LoginApi();

  const body = {
    // string (optional)
    clientName: clientName_example,
    // string (optional)
    clientReturnUri: clientReturnUri_example,
    // string (optional)
    institution: institution_example,
    // string (optional)
    redirectUri: redirectUri_example,
  } satisfies Login0Request;

  try {
    const data = await api.login_0(body);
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
| **clientName** | `string` |  | [Optional] [Defaults to `undefined`] |
| **clientReturnUri** | `string` |  | [Optional] [Defaults to `undefined`] |
| **institution** | `string` |  | [Optional] [Defaults to `undefined`] |
| **redirectUri** | `string` |  | [Optional] [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/x-www-form-urlencoded`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **303** | Redirect to the hosted sign-in page when the login cannot start |  -  |
| **307** | Redirect to the configured login identity provider |  -  |
| **400** | Invalid login request or redirect URI |  -  |
| **500** | The login could not be started |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## logout

> logout(authorization)

Revoke the current TMS token, clear its cookie, and start identity-provider logout.

### Example

```ts
import {
  Configuration,
  LoginApi,
} from 'tms-api-ts';
import type { LogoutRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new LoginApi();

  const body = {
    // string | Optional TMS bearer token (optional)
    authorization: authorization_example,
  } satisfies LogoutRequest;

  try {
    const data = await api.logout(body);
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
| **authorization** | `string` | Optional TMS bearer token | [Optional] [Defaults to `undefined`] |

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
| **303** | Redirect to the login identity provider\&#39;s logout page |  -  |
| **500** | Logout could not be completed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## logoutIdp

> logoutIdp(institution)

Redirect from Globus logout to the institution\&#39;s configured identity-provider logout page.

### Example

```ts
import {
  Configuration,
  LoginApi,
} from 'tms-api-ts';
import type { LogoutIdpRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new LoginApi();

  const body = {
    // string
    institution: institution_example,
  } satisfies LogoutIdpRequest;

  try {
    const data = await api.logoutIdp(body);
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
| **institution** | `string` |  | [Defaults to `undefined`] |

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
| **303** | Redirect to the institution identity provider\&#39;s logout page |  -  |
| **500** | The logout redirect could not be created |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## whoami

> WhoAmIResponse whoami()

Return identity information from the authenticated user\&#39;s TMS token.

### Example

```ts
import {
  Configuration,
  LoginApi,
} from 'tms-api-ts';
import type { WhoamiRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new LoginApi();

  try {
    const data = await api.whoami();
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

[**WhoAmIResponse**](WhoAmIResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Authenticated identity returned |  -  |
| **401** | The TMS token is missing or invalid |  -  |
| **500** | Identity information could not be returned |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

