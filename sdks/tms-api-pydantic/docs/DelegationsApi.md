# tms_api_pydantic.DelegationsApi

All URIs are relative to *http://localhost:3000*

Method | HTTP request | Description
------------- | ------------- | -------------
[**add_delegation**](DelegationsApi.md#add_delegation) | **POST** /delegations | Create a delegation after verifying that the authenticated user recently logged in to the requested resource provider.
[**delete_delegation**](DelegationsApi.md#delete_delegation) | **DELETE** /delegations/{client_name}/{delegation_id} | Deletes the specified delegation for the
[**list_delegations**](DelegationsApi.md#list_delegations) | **GET** /delegations | List all the delegations issued by the the requesting client and tms identity
[**list_delegations_by_client_id**](DelegationsApi.md#list_delegations_by_client_id) | **GET** /delegations/{client_name} | List all the delegations issued for a tms identity by the client identifier provided in the request. Normal clients can only list their own delegations. The TMS client can list delegations for any client.


# **add_delegation**
> AddDelegationResponse add_delegation(add_delegation_request_body)

Create a delegation after verifying that the authenticated user recently logged in to the requested resource provider.

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.add_delegation_request_body import AddDelegationRequestBody
from tms_api_pydantic.models.add_delegation_response import AddDelegationResponse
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
    api_instance = tms_api_pydantic.DelegationsApi(api_client)
    add_delegation_request_body = tms_api_pydantic.AddDelegationRequestBody() # AddDelegationRequestBody | The client and resource-provider account receiving delegated access

    try:
        # Create a delegation after verifying that the authenticated user recently logged in to the requested resource provider.
        api_response = await api_instance.add_delegation(add_delegation_request_body)
        print("The response of DelegationsApi->add_delegation:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling DelegationsApi->add_delegation: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **add_delegation_request_body** | [**AddDelegationRequestBody**](AddDelegationRequestBody.md)| The client and resource-provider account receiving delegated access | 

### Return type

[**AddDelegationResponse**](AddDelegationResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Delegation created |  -  |
**401** | The client is not authorized or the resource-provider login is stale |  -  |
**500** | The delegation could not be created |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **delete_delegation**
> List[Delegation] delete_delegation(delegation_id, client_name)

Deletes the specified delegation for the

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.delegation import Delegation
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
    api_instance = tms_api_pydantic.DelegationsApi(api_client)
    delegation_id = 56 # int | 
    client_name = 'client_name_example' # str | 

    try:
        # Deletes the specified delegation for the
        api_response = await api_instance.delete_delegation(delegation_id, client_name)
        print("The response of DelegationsApi->delete_delegation:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling DelegationsApi->delete_delegation: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **delegation_id** | **int**|  | 
 **client_name** | **str**|  | 

### Return type

[**List[Delegation]**](Delegation.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Delegation created |  -  |
**401** | Unauthorized |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **list_delegations**
> List[Delegation] list_delegations()

List all the delegations issued by the the requesting client and tms identity

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.delegation import Delegation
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
    api_instance = tms_api_pydantic.DelegationsApi(api_client)

    try:
        # List all the delegations issued by the the requesting client and tms identity
        api_response = await api_instance.list_delegations()
        print("The response of DelegationsApi->list_delegations:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling DelegationsApi->list_delegations: %s\n" % e)
```



### Parameters

This endpoint does not need any parameter.

### Return type

[**List[Delegation]**](Delegation.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Delegations listed |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **list_delegations_by_client_id**
> List[Delegation] list_delegations_by_client_id(client_name)

List all the delegations issued for a tms identity by the client identifier provided in the request. Normal clients can only list their own delegations. The TMS client can list delegations for any client.

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.delegation import Delegation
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
    api_instance = tms_api_pydantic.DelegationsApi(api_client)
    client_name = 'client_name_example' # str | 

    try:
        # List all the delegations issued for a tms identity by the client identifier provided in the request. Normal clients can only list their own delegations. The TMS client can list delegations for any client.
        api_response = await api_instance.list_delegations_by_client_id(client_name)
        print("The response of DelegationsApi->list_delegations_by_client_id:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling DelegationsApi->list_delegations_by_client_id: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **client_name** | **str**|  | 

### Return type

[**List[Delegation]**](Delegation.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Delegation created |  -  |
**401** | Unauthorized |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

