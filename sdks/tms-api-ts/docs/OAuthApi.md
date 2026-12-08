# OAuthApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**authorizeOauth**](OAuthApi.md#authorizeoauth) | **GET** /oauth2/authorize | Start an OAuth 2.0 authorization-code flow for a registered TMS client. |
| [**createOauthToken**](OAuthApi.md#createoauthtoken) | **POST** /oauth2/tokens | Exchange an OAuth authorization code for a TMS access token. |
| [**oauthCallback**](OAuthApi.md#oauthcallback) | **GET** /oauth2/callback | Complete the upstream identity-provider callback and redirect the browser to the client. |



## authorizeOauth

> authorizeOauth(responseType, clientId, redirectUri, scope, state, institution)

Start an OAuth 2.0 authorization-code flow for a registered TMS client.

### Example

```ts
import {
  Configuration,
  OAuthApi,
} from 'tms-api-ts';
import type { AuthorizeOauthRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new OAuthApi();

  const body = {
    // ResponseType
    responseType: ...,
    // string
    clientId: clientId_example,
    // string
    redirectUri: redirectUri_example,
    // string (optional)
    scope: scope_example,
    // string (optional)
    state: state_example,
    // string (optional)
    institution: institution_example,
  } satisfies AuthorizeOauthRequest;

  try {
    const data = await api.authorizeOauth(body);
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
| **responseType** | `ResponseType` |  | [Defaults to `undefined`] |
| **clientId** | `string` |  | [Defaults to `undefined`] |
| **redirectUri** | `string` |  | [Defaults to `undefined`] |
| **scope** | `string` |  | [Optional] [Defaults to `undefined`] |
| **state** | `string` |  | [Optional] [Defaults to `undefined`] |
| **institution** | `string` |  | [Optional] [Defaults to `undefined`] |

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
| **303** | Redirect to the hosted institution picker or back to the client |  -  |
| **307** | Redirect to the configured login identity provider |  -  |
| **400** | Invalid authorization request or redirect URI |  -  |
| **500** | The authorization request could not be processed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createOauthToken

> OAuthTokenResponse createOauthToken(oAuthTokenRequest)

Exchange an OAuth authorization code for a TMS access token.

### Example

```ts
import {
  Configuration,
  OAuthApi,
} from 'tms-api-ts';
import type { CreateOauthTokenRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new OAuthApi();

  const body = {
    // OAuthTokenRequest | Authorization-code token request
    oAuthTokenRequest: ...,
  } satisfies CreateOauthTokenRequest;

  try {
    const data = await api.createOauthToken(body);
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
| **oAuthTokenRequest** | [OAuthTokenRequest](OAuthTokenRequest.md) | Authorization-code token request | |

### Return type

[**OAuthTokenResponse**](OAuthTokenResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Access token issued |  -  |
| **400** | Invalid client, redirect URI, grant type, or authorization code |  -  |
| **500** | The token could not be issued |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## oauthCallback

> oauthCallback(code, state, error, errorDescription)

Complete the upstream identity-provider callback and redirect the browser to the client.

### Example

```ts
import {
  Configuration,
  OAuthApi,
} from 'tms-api-ts';
import type { OauthCallbackRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new OAuthApi();

  const body = {
    // string | Authorization code returned by the identity provider (optional)
    code: code_example,
    // string | State returned by the identity provider (optional)
    state: state_example,
    // string | OAuth error returned by the identity provider (optional)
    error: error_example,
    // string | Description of the OAuth error (optional)
    errorDescription: errorDescription_example,
  } satisfies OauthCallbackRequest;

  try {
    const data = await api.oauthCallback(body);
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
| **303** | Redirect to the client or hosted sign-in page |  -  |
| **400** | Malformed callback query |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

