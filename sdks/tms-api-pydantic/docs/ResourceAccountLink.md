# ResourceAccountLink


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**enabled** | **bool** |  | 
**id** | **int** |  | 
**last_login** | **str** |  | 
**resource_provider_name** | **str** |  | 
**rp_account** | **str** |  | 
**rp_id** | **str** |  | 
**tms_identity** | **str** |  | 

## Example

```python
from tms_api_pydantic.models.resource_account_link import ResourceAccountLink

# TODO update the JSON string below
json = "{}"
# create an instance of ResourceAccountLink from a JSON string
resource_account_link_instance = ResourceAccountLink.from_json(json)
# print the JSON string representation of the object
print(ResourceAccountLink.to_json())

# convert the object into a dict
resource_account_link_dict = resource_account_link_instance.to_dict()
# create an instance of ResourceAccountLink from a dict
resource_account_link_from_dict = ResourceAccountLink.from_dict(resource_account_link_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


