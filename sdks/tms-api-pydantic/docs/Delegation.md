# Delegation


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**client_id** | **str** |  | 
**client_name** | **str** |  | 
**created** | **str** |  | 
**expires_at** | **str** |  | 
**id** | **int** |  | 
**rp_account** | **str** |  | 
**rp_id** | **str** |  | 
**tms_identity** | **str** |  | 
**updated** | **str** |  | 

## Example

```python
from tms_api_pydantic.models.delegation import Delegation

# TODO update the JSON string below
json = "{}"
# create an instance of Delegation from a JSON string
delegation_instance = Delegation.from_json(json)
# print the JSON string representation of the object
print(Delegation.to_json())

# convert the object into a dict
delegation_dict = delegation_instance.to_dict()
# create an instance of Delegation from a dict
delegation_from_dict = Delegation.from_dict(delegation_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


