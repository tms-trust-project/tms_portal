# tms_api_pydantic.OAuthApi

All URIs are relative to *http://localhost:3000*

Method | HTTP request | Description
------------- | ------------- | -------------
[**authorize_oauth**](OAuthApi.md#authorize_oauth) | **GET** /oauth2/authorize | Start an OAuth 2.0 authorization-code flow for a registered TMS client.
[**create_oauth_token**](OAuthApi.md#create_oauth_token) | **POST** /oauth2/tokens | Exchange an OAuth authorization code for a TMS access token.
[**oauth_callback**](OAuthApi.md#oauth_callback) | **GET** /oauth2/callback | Complete the upstream identity-provider callback and redirect the browser to the client.


# **authorize_oauth**
> authorize_oauth(response_type, client_id, redirect_uri, scope=scope, state=state, institution=institution)

Start an OAuth 2.0 authorization-code flow for a registered TMS client.

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.response_type import ResponseType
from tms_api_pydantic.rest import ApiException
from pprint import pprint

# Defining the host is optional and defaults to http://localhost:3000
# See configuration.py for a list of all supported configuration parameters.
configuration = tms_api_pydantic.Configuration(
    host = "http://localhost:3000"
)


# Enter a context with an instance of the API client
async with tms_api_pydantic.ApiClient(configuration) as api_client:
    # Create an instance of the API class
    api_instance = tms_api_pydantic.OAuthApi(api_client)
    response_type = tms_api_pydantic.ResponseType() # ResponseType | 
    client_id = 'client_id_example' # str | 
    redirect_uri = 'redirect_uri_example' # str | 
    scope = 'scope_example' # str |  (optional)
    state = 'state_example' # str |  (optional)
    institution = 'institution_example' # str |  (optional)

    try:
        # Start an OAuth 2.0 authorization-code flow for a registered TMS client.
        await api_instance.authorize_oauth(response_type, client_id, redirect_uri, scope=scope, state=state, institution=institution)
    except Exception as e:
        print("Exception when calling OAuthApi->authorize_oauth: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **response_type** | [**ResponseType**](.md)|  | 
 **client_id** | **str**|  | 
 **redirect_uri** | **str**|  | 
 **scope** | **str**|  | [optional] 
 **state** | **str**|  | [optional] 
 **institution** | **str**|  | [optional] 

### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**303** | Redirect to the hosted institution picker or back to the client |  -  |
**307** | Redirect to the configured login identity provider |  -  |
**400** | Invalid authorization request or redirect URI |  -  |
**500** | The authorization request could not be processed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **create_oauth_token**
> OAuthTokenResponse create_oauth_token(o_auth_token_request)

Exchange an OAuth authorization code for a TMS access token.

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.o_auth_token_request import OAuthTokenRequest
from tms_api_pydantic.models.o_auth_token_response import OAuthTokenResponse
from tms_api_pydantic.rest import ApiException
from pprint import pprint

# Defining the host is optional and defaults to http://localhost:3000
# See configuration.py for a list of all supported configuration parameters.
configuration = tms_api_pydantic.Configuration(
    host = "http://localhost:3000"
)


# Enter a context with an instance of the API client
async with tms_api_pydantic.ApiClient(configuration) as api_client:
    # Create an instance of the API class
    api_instance = tms_api_pydantic.OAuthApi(api_client)
    o_auth_token_request = tms_api_pydantic.OAuthTokenRequest() # OAuthTokenRequest | Authorization-code token request

    try:
        # Exchange an OAuth authorization code for a TMS access token.
        api_response = await api_instance.create_oauth_token(o_auth_token_request)
        print("The response of OAuthApi->create_oauth_token:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling OAuthApi->create_oauth_token: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **o_auth_token_request** | [**OAuthTokenRequest**](OAuthTokenRequest.md)| Authorization-code token request | 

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
**200** | Access token issued |  -  |
**400** | Invalid client, redirect URI, grant type, or authorization code |  -  |
**500** | The token could not be issued |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **oauth_callback**
> oauth_callback(code=code, state=state, error=error, error_description=error_description)

Complete the upstream identity-provider callback and redirect the browser to the client.

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.rest import ApiException
from pprint import pprint

# Defining the host is optional and defaults to http://localhost:3000
# See configuration.py for a list of all supported configuration parameters.
configuration = tms_api_pydantic.Configuration(
    host = "http://localhost:3000"
)


# Enter a context with an instance of the API client
async with tms_api_pydantic.ApiClient(configuration) as api_client:
    # Create an instance of the API class
    api_instance = tms_api_pydantic.OAuthApi(api_client)
    code = 'code_example' # str | Authorization code returned by the identity provider (optional)
    state = 'state_example' # str | State returned by the identity provider (optional)
    error = 'error_example' # str | OAuth error returned by the identity provider (optional)
    error_description = 'error_description_example' # str | Description of the OAuth error (optional)

    try:
        # Complete the upstream identity-provider callback and redirect the browser to the client.
        await api_instance.oauth_callback(code=code, state=state, error=error, error_description=error_description)
    except Exception as e:
        print("Exception when calling OAuthApi->oauth_callback: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **code** | **str**| Authorization code returned by the identity provider | [optional] 
 **state** | **str**| State returned by the identity provider | [optional] 
 **error** | **str**| OAuth error returned by the identity provider | [optional] 
 **error_description** | **str**| Description of the OAuth error | [optional] 

### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**303** | Redirect to the client or hosted sign-in page |  -  |
**400** | Malformed callback query |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

