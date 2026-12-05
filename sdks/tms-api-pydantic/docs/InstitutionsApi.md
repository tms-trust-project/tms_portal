# tms_api_pydantic.InstitutionsApi

All URIs are relative to *http://localhost:3000*

Method | HTTP request | Description
------------- | ------------- | -------------
[**get_institution_by_id**](InstitutionsApi.md#get_institution_by_id) | **GET** /institutions/{institution_id} | Find an institution by its institution identifier.
[**list_institutions**](InstitutionsApi.md#list_institutions) | **GET** /institutions | List all institutions.


# **get_institution_by_id**
> Institution get_institution_by_id(institution_id)

Find an institution by its institution identifier.

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.institution import Institution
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
    api_instance = tms_api_pydantic.InstitutionsApi(api_client)
    institution_id = 'institution_id_example' # str | Institution identifier

    try:
        # Find an institution by its institution identifier.
        api_response = await api_instance.get_institution_by_id(institution_id)
        print("The response of InstitutionsApi->get_institution_by_id:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling InstitutionsApi->get_institution_by_id: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **institution_id** | **str**| Institution identifier | 

### Return type

[**Institution**](Institution.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Institution found |  -  |
**404** | Institution not found |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **list_institutions**
> List[Institution] list_institutions()

List all institutions.

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.institution import Institution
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
    api_instance = tms_api_pydantic.InstitutionsApi(api_client)

    try:
        # List all institutions.
        api_response = await api_instance.list_institutions()
        print("The response of InstitutionsApi->list_institutions:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling InstitutionsApi->list_institutions: %s\n" % e)
```



### Parameters

This endpoint does not need any parameter.

### Return type

[**List[Institution]**](Institution.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Institutions listed |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

