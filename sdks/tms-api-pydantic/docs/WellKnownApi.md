# tms_api_pydantic.WellKnownApi

All URIs are relative to *http://localhost:3000*

Method | HTTP request | Description
------------- | ------------- | -------------
[**get_jwks**](WellKnownApi.md#get_jwks) | **GET** /{client_id}/jwks.json | Return the JSON Web Key Set used to verify TMS tokens issued for a registered client.
[**get_openid_configuration**](WellKnownApi.md#get_openid_configuration) | **GET** /{client_id}/.well-known/openid-configuration | Return this TMS client&#39;s OpenID Connect discovery document.


# **get_jwks**
> JwkSetResponse get_jwks(client_id)

Return the JSON Web Key Set used to verify TMS tokens issued for a registered client.

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.jwk_set_response import JwkSetResponse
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
    api_instance = tms_api_pydantic.WellKnownApi(api_client)
    client_id = 'client_id_example' # str | 

    try:
        # Return the JSON Web Key Set used to verify TMS tokens issued for a registered client.
        api_response = await api_instance.get_jwks(client_id)
        print("The response of WellKnownApi->get_jwks:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling WellKnownApi->get_jwks: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **client_id** | **str**|  | 

### Return type

[**JwkSetResponse**](JwkSetResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | JSON Web Key Set returned |  -  |
**400** | The client identifier is not registered |  -  |
**500** | The JSON Web Key Set could not be returned |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **get_openid_configuration**
> OpenidConfiguration get_openid_configuration(client_id)

Return this TMS client's OpenID Connect discovery document.

### Example


```python
import tms_api_pydantic
from tms_api_pydantic.models.openid_configuration import OpenidConfiguration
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
    api_instance = tms_api_pydantic.WellKnownApi(api_client)
    client_id = 'client_id_example' # str | 

    try:
        # Return this TMS client's OpenID Connect discovery document.
        api_response = await api_instance.get_openid_configuration(client_id)
        print("The response of WellKnownApi->get_openid_configuration:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling WellKnownApi->get_openid_configuration: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **client_id** | **str**|  | 

### Return type

[**OpenidConfiguration**](OpenidConfiguration.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OpenID Connect configuration returned |  -  |
**500** | The OpenID Connect configuration could not be returned |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

