# tms_api_pydantic.ClientsApi

All URIs are relative to *http://localhost:3000*

Method | HTTP request | Description
------------- | ------------- | -------------
[**get_client_by_id**](ClientsApi.md#get_client_by_id) | **GET** /clients/{client_id} | Find a client by its client identifier.
[**list_allowed_redirects_for_client**](ClientsApi.md#list_allowed_redirects_for_client) | **GET** /clients/{client_id}/allowed-redirects | List all redirect URIs for a client
[**list_clients**](ClientsApi.md#list_clients) | **GET** /clients | List all clients


# **get_client_by_id**
> ClientDetails get_client_by_id(client_id)

Find a client by its client identifier.

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.client_details import ClientDetails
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
    api_instance = tms_api_pydantic.ClientsApi(api_client)
    client_id = 'client_id_example' # str | 

    try:
        # Find a client by its client identifier.
        api_response = await api_instance.get_client_by_id(client_id)
        print("The response of ClientsApi->get_client_by_id:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling ClientsApi->get_client_by_id: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **client_id** | **str**|  | 

### Return type

[**ClientDetails**](ClientDetails.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Client found |  -  |
**404** | Client not found |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **list_allowed_redirects_for_client**
> List[AllowedRedirect] list_allowed_redirects_for_client(client_id)

List all redirect URIs for a client

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.allowed_redirect import AllowedRedirect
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
    api_instance = tms_api_pydantic.ClientsApi(api_client)
    client_id = 'client_id_example' # str | 

    try:
        # List all redirect URIs for a client
        api_response = await api_instance.list_allowed_redirects_for_client(client_id)
        print("The response of ClientsApi->list_allowed_redirects_for_client:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling ClientsApi->list_allowed_redirects_for_client: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **client_id** | **str**|  | 

### Return type

[**List[AllowedRedirect]**](AllowedRedirect.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Allowed Redirects listed |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **list_clients**
> List[Client] list_clients()

List all clients

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.client import Client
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
    api_instance = tms_api_pydantic.ClientsApi(api_client)

    try:
        # List all clients
        api_response = await api_instance.list_clients()
        print("The response of ClientsApi->list_clients:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling ClientsApi->list_clients: %s\n" % e)
```



### Parameters

This endpoint does not need any parameter.

### Return type

[**List[Client]**](Client.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Clients listed |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

