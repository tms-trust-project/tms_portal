# ClientDetails


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**allowed_redirects** | **List[str]** |  | 
**created** | **str** |  | 
**enabled** | **bool** |  | 
**id** | **str** |  | 
**name** | **str** |  | 
**updated** | **str** |  | 

## Example

```python
from tms_api_pydantic.models.client_details import ClientDetails

# TODO update the JSON string below
json = "{}"
# create an instance of ClientDetails from a JSON string
client_details_instance = ClientDetails.from_json(json)
# print the JSON string representation of the object
print(ClientDetails.to_json())

# convert the object into a dict
client_details_dict = client_details_instance.to_dict()
# create an instance of ClientDetails from a dict
client_details_from_dict = ClientDetails.from_dict(client_details_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


