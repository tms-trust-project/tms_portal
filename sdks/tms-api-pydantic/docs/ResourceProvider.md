# ResourceProvider


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**client_id** | **str** |  | 
**id** | **str** |  | 
**name** | **str** |  | 
**oauth2_token_url** | **str** |  | 
**user_info_url** | **str** |  | [optional] 

## Example

```python
from tms_api_pydantic.models.resource_provider import ResourceProvider

# TODO update the JSON string below
json = "{}"
# create an instance of ResourceProvider from a JSON string
resource_provider_instance = ResourceProvider.from_json(json)
# print the JSON string representation of the object
print(ResourceProvider.to_json())

# convert the object into a dict
resource_provider_dict = resource_provider_instance.to_dict()
# create an instance of ResourceProvider from a dict
resource_provider_from_dict = ResourceProvider.from_dict(resource_provider_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


