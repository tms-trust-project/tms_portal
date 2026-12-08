# ResourceAccountLogin


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**enabled** | **bool** |  | 
**id** | **int** |  | 
**last_login** | **str** |  | 
**rp_account** | **str** |  | 
**rp_id** | **str** |  | 
**tms_identity** | **str** |  | 

## Example

```python
from tms_api_pydantic.models.resource_account_login import ResourceAccountLogin

# TODO update the JSON string below
json = "{}"
# create an instance of ResourceAccountLogin from a JSON string
resource_account_login_instance = ResourceAccountLogin.from_json(json)
# print the JSON string representation of the object
print(ResourceAccountLogin.to_json())

# convert the object into a dict
resource_account_login_dict = resource_account_login_instance.to_dict()
# create an instance of ResourceAccountLogin from a dict
resource_account_login_from_dict = ResourceAccountLogin.from_dict(resource_account_login_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


