# AddDelegationResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**result** | [**Delegation**](Delegation.md) |  | 
**status** | **int** |  | 

## Example

```python
from tms_api_pydantic.models.add_delegation_response import AddDelegationResponse

# TODO update the JSON string below
json = "{}"
# create an instance of AddDelegationResponse from a JSON string
add_delegation_response_instance = AddDelegationResponse.from_json(json)
# print the JSON string representation of the object
print(AddDelegationResponse.to_json())

# convert the object into a dict
add_delegation_response_dict = add_delegation_response_instance.to_dict()
# create an instance of AddDelegationResponse from a dict
add_delegation_response_from_dict = AddDelegationResponse.from_dict(add_delegation_response_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


