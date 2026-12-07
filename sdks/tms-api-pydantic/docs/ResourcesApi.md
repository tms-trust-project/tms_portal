# tms_api_pydantic.ResourcesApi

All URIs are relative to *http://localhost:3000*

Method | HTTP request | Description
------------- | ------------- | -------------
[**authorize_resource_provider**](ResourcesApi.md#authorize_resource_provider) | **GET** /resources/providers/authorize | Start OAuth authorization for linking an authenticated user&#39;s resource-provider account.
[**get_resource**](ResourcesApi.md#get_resource) | **GET** /resources/{provider_id}/{provider_account_id} | List resources for an account at a resource provider.
[**list_linked_resource_providers**](ResourcesApi.md#list_linked_resource_providers) | **GET** /resources/providers/links | List resource-provider accounts linked to the authenticated TMS identity.
[**list_resource_providers**](ResourcesApi.md#list_resource_providers) | **GET** /resources/providers | List resource providers, optionally restricting the result to providers already linked by the user.
[**resource_provider_callback**](ResourcesApi.md#resource_provider_callback) | **GET** /resources/providers/callback | Complete a resource-provider OAuth login and link the account to the TMS identity.
[**unlink_resource_provider**](ResourcesApi.md#unlink_resource_provider) | **DELETE** /resources/providers/links/{resource_provider_link_id} | Remove a resource-provider account link from the authenticated TMS identity.


# **authorize_resource_provider**
> authorize_resource_provider(provider_id, redirect_url, state=state)

Start OAuth authorization for linking an authenticated user's resource-provider account.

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
    api_instance = tms_api_pydantic.ResourcesApi(api_client)
    provider_id = 'provider_id_example' # str | 
    redirect_url = 'redirect_url_example' # str | 
    state = 'state_example' # str |  (optional)

    try:
        # Start OAuth authorization for linking an authenticated user's resource-provider account.
        await api_instance.authorize_resource_provider(provider_id, redirect_url, state=state)
    except Exception as e:
        print("Exception when calling ResourcesApi->authorize_resource_provider: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **provider_id** | **str**|  | 
 **redirect_url** | **str**|  | 
 **state** | **str**|  | [optional] 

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
**307** | Redirect to the resource provider&#39;s authorization endpoint |  -  |
**400** | Invalid provider or redirect URL |  -  |
**401** | The TMS token is missing or invalid |  -  |
**500** | Resource-provider authorization could not be started |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **get_resource**
> List[Resource] get_resource(provider_id, provider_account_id)

List resources for an account at a resource provider.

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.resource import Resource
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
    api_instance = tms_api_pydantic.ResourcesApi(api_client)
    provider_id = 'provider_id_example' # str | 
    provider_account_id = 'provider_account_id_example' # str | 

    try:
        # List resources for an account at a resource provider.
        api_response = await api_instance.get_resource(provider_id, provider_account_id)
        print("The response of ResourcesApi->get_resource:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling ResourcesApi->get_resource: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **provider_id** | **str**|  | 
 **provider_account_id** | **str**|  | 

### Return type

[**List[Resource]**](Resource.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Resources listed |  -  |
**401** | The TMS token is missing or invalid |  -  |
**500** | The resources could not be listed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **list_linked_resource_providers**
> List[ResourceAccountLink] list_linked_resource_providers()

List resource-provider accounts linked to the authenticated TMS identity.

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.resource_account_link import ResourceAccountLink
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
    api_instance = tms_api_pydantic.ResourcesApi(api_client)

    try:
        # List resource-provider accounts linked to the authenticated TMS identity.
        api_response = await api_instance.list_linked_resource_providers()
        print("The response of ResourcesApi->list_linked_resource_providers:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling ResourcesApi->list_linked_resource_providers: %s\n" % e)
```



### Parameters

This endpoint does not need any parameter.

### Return type

[**List[ResourceAccountLink]**](ResourceAccountLink.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Linked resource-provider accounts listed |  -  |
**401** | The TMS token is missing or invalid |  -  |
**500** | The linked accounts could not be listed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **list_resource_providers**
> List[ResourceProvider] list_resource_providers(linked_only=linked_only)

List resource providers, optionally restricting the result to providers already linked by the user.

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.resource_provider import ResourceProvider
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
    api_instance = tms_api_pydantic.ResourcesApi(api_client)
    linked_only = True # bool |  (optional)

    try:
        # List resource providers, optionally restricting the result to providers already linked by the user.
        api_response = await api_instance.list_resource_providers(linked_only=linked_only)
        print("The response of ResourcesApi->list_resource_providers:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling ResourcesApi->list_resource_providers: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **linked_only** | **bool**|  | [optional] 

### Return type

[**List[ResourceProvider]**](ResourceProvider.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Resource providers listed |  -  |
**401** | The TMS token is missing or invalid |  -  |
**500** | The resource providers could not be listed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **resource_provider_callback**
> resource_provider_callback(code, state)

Complete a resource-provider OAuth login and link the account to the TMS identity.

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
    api_instance = tms_api_pydantic.ResourcesApi(api_client)
    code = 'code_example' # str | 
    state = 'state_example' # str | 

    try:
        # Complete a resource-provider OAuth login and link the account to the TMS identity.
        await api_instance.resource_provider_callback(code, state)
    except Exception as e:
        print("Exception when calling ResourcesApi->resource_provider_callback: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **code** | **str**|  | 
 **state** | **str**|  | 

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
**307** | Resource-provider account linked and redirected to the validated return URL |  -  |
**401** | The state cookie is missing or does not match |  -  |
**500** | The resource-provider login could not be completed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **unlink_resource_provider**
> ResourceAccountLogin unlink_resource_provider(resource_provider_link_id)

Remove a resource-provider account link from the authenticated TMS identity.

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.resource_account_login import ResourceAccountLogin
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
    api_instance = tms_api_pydantic.ResourcesApi(api_client)
    resource_provider_link_id = 56 # int | 

    try:
        # Remove a resource-provider account link from the authenticated TMS identity.
        api_response = await api_instance.unlink_resource_provider(resource_provider_link_id)
        print("The response of ResourcesApi->unlink_resource_provider:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling ResourcesApi->unlink_resource_provider: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **resource_provider_link_id** | **int**|  | 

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
**200** | Resource-provider account unlinked |  -  |
**401** | The TMS token is missing or invalid |  -  |
**500** | The resource-provider account could not be unlinked |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

