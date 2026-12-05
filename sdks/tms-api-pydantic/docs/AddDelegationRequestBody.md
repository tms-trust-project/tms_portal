# AddDelegationRequestBody


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**client_name** | **str** |  | 
**resource_provider_account** | **str** |  | 
**resource_provider_id** | **str** |  | 

## Example

```python
from tms_api_pydantic.models.add_delegation_request_body import AddDelegationRequestBody

# TODO update the JSON string below
json = "{}"
# create an instance of AddDelegationRequestBody from a JSON string
add_delegation_request_body_instance = AddDelegationRequestBody.from_json(json)
# print the JSON string representation of the object
print(AddDelegationRequestBody.to_json())

# convert the object into a dict
add_delegation_request_body_dict = add_delegation_request_body_instance.to_dict()
# create an instance of AddDelegationRequestBody from a dict
add_delegation_request_body_from_dict = AddDelegationRequestBody.from_dict(add_delegation_request_body_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


