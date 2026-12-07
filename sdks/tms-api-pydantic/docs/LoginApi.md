# tms_api_pydantic.LoginApi

All URIs are relative to *http://localhost:3000*

Method | HTTP request | Description
------------- | ------------- | -------------
[**list_identity_providers**](LoginApi.md#list_identity_providers) | **GET** /login/idps | List identity providers configured for TMS login.
[**login**](LoginApi.md#login) | **GET** /login | Start a portal login through an approved institution.
[**login_0**](LoginApi.md#login_0) | **POST** /login | Start a portal login through an approved institution.
[**login_callback**](LoginApi.md#login_callback) | **GET** /login/callback | Complete a portal login after the identity provider redirects back to TMS.
[**logout**](LoginApi.md#logout) | **POST** /logout | Revoke the current TMS token, clear its cookie, and start identity-provider logout.
[**logout_idp**](LoginApi.md#logout_idp) | **GET** /logout/idp | Redirect from Globus logout to the institution&#39;s configured identity-provider logout page.
[**whoami**](LoginApi.md#whoami) | **GET** /login/whoami | Return identity information from the authenticated user&#39;s TMS token.


# **list_identity_providers**
> List[IdentityProvider] list_identity_providers()

List identity providers configured for TMS login.

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.identity_provider import IdentityProvider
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
    api_instance = tms_api_pydantic.LoginApi(api_client)

    try:
        # List identity providers configured for TMS login.
        api_response = await api_instance.list_identity_providers()
        print("The response of LoginApi->list_identity_providers:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling LoginApi->list_identity_providers: %s\n" % e)
```



### Parameters

This endpoint does not need any parameter.

### Return type

[**List[IdentityProvider]**](IdentityProvider.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Login identity providers listed |  -  |
**500** | The identity providers could not be listed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **login**
> login(client_name=client_name, client_return_uri=client_return_uri, institution=institution, redirect_uri=redirect_uri)

Start a portal login through an approved institution.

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
    api_instance = tms_api_pydantic.LoginApi(api_client)
    client_name = 'client_name_example' # str |  (optional)
    client_return_uri = 'client_return_uri_example' # str |  (optional)
    institution = 'institution_example' # str |  (optional)
    redirect_uri = 'redirect_uri_example' # str |  (optional)

    try:
        # Start a portal login through an approved institution.
        await api_instance.login(client_name=client_name, client_return_uri=client_return_uri, institution=institution, redirect_uri=redirect_uri)
    except Exception as e:
        print("Exception when calling LoginApi->login: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **client_name** | **str**|  | [optional] 
 **client_return_uri** | **str**|  | [optional] 
 **institution** | **str**|  | [optional] 
 **redirect_uri** | **str**|  | [optional] 

### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/x-www-form-urlencoded
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**303** | Redirect to the hosted sign-in page when the login cannot start |  -  |
**307** | Redirect to the configured login identity provider |  -  |
**400** | Invalid login request or redirect URI |  -  |
**500** | The login could not be started |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **login_0**
> login_0(client_name=client_name, client_return_uri=client_return_uri, institution=institution, redirect_uri=redirect_uri)

Start a portal login through an approved institution.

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
    api_instance = tms_api_pydantic.LoginApi(api_client)
    client_name = 'client_name_example' # str |  (optional)
    client_return_uri = 'client_return_uri_example' # str |  (optional)
    institution = 'institution_example' # str |  (optional)
    redirect_uri = 'redirect_uri_example' # str |  (optional)

    try:
        # Start a portal login through an approved institution.
        await api_instance.login_0(client_name=client_name, client_return_uri=client_return_uri, institution=institution, redirect_uri=redirect_uri)
    except Exception as e:
        print("Exception when calling LoginApi->login_0: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **client_name** | **str**|  | [optional] 
 **client_return_uri** | **str**|  | [optional] 
 **institution** | **str**|  | [optional] 
 **redirect_uri** | **str**|  | [optional] 

### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/x-www-form-urlencoded
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**303** | Redirect to the hosted sign-in page when the login cannot start |  -  |
**307** | Redirect to the configured login identity provider |  -  |
**400** | Invalid login request or redirect URI |  -  |
**500** | The login could not be started |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **login_callback**
> login_callback(code=code, state=state, error=error, error_description=error_description)

Complete a portal login after the identity provider redirects back to TMS.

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
    api_instance = tms_api_pydantic.LoginApi(api_client)
    code = 'code_example' # str | Authorization code returned by the identity provider (optional)
    state = 'state_example' # str | State returned by the identity provider (optional)
    error = 'error_example' # str | OAuth error returned by the identity provider (optional)
    error_description = 'error_description_example' # str | Description of the OAuth error (optional)

    try:
        # Complete a portal login after the identity provider redirects back to TMS.
        await api_instance.login_callback(code=code, state=state, error=error, error_description=error_description)
    except Exception as e:
        print("Exception when calling LoginApi->login_callback: %s\n" % e)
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
**303** | Redirect to the hosted sign-in page after a rejected login |  -  |
**307** | Redirect to the validated post-login URI |  -  |
**400** | Malformed callback query |  -  |
**500** | The callback response could not be created |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **logout**
> logout(authorization=authorization)

Revoke the current TMS token, clear its cookie, and start identity-provider logout.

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
    api_instance = tms_api_pydantic.LoginApi(api_client)
    authorization = 'authorization_example' # str | Optional TMS bearer token (optional)

    try:
        # Revoke the current TMS token, clear its cookie, and start identity-provider logout.
        await api_instance.logout(authorization=authorization)
    except Exception as e:
        print("Exception when calling LoginApi->logout: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **authorization** | **str**| Optional TMS bearer token | [optional] 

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
**303** | Redirect to the login identity provider&#39;s logout page |  -  |
**500** | Logout could not be completed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **logout_idp**
> logout_idp(institution)

Redirect from Globus logout to the institution's configured identity-provider logout page.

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
    api_instance = tms_api_pydantic.LoginApi(api_client)
    institution = 'institution_example' # str | 

    try:
        # Redirect from Globus logout to the institution's configured identity-provider logout page.
        await api_instance.logout_idp(institution)
    except Exception as e:
        print("Exception when calling LoginApi->logout_idp: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **institution** | **str**|  | 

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
**303** | Redirect to the institution identity provider&#39;s logout page |  -  |
**500** | The logout redirect could not be created |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **whoami**
> WhoAmIResponse whoami()

Return identity information from the authenticated user's TMS token.

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.who_am_i_response import WhoAmIResponse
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
    api_instance = tms_api_pydantic.LoginApi(api_client)

    try:
        # Return identity information from the authenticated user's TMS token.
        api_response = await api_instance.whoami()
        print("The response of LoginApi->whoami:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling LoginApi->whoami: %s\n" % e)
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
**200** | Authenticated identity returned |  -  |
**401** | The TMS token is missing or invalid |  -  |
**500** | Identity information could not be returned |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

