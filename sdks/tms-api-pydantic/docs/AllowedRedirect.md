# AllowedRedirect


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**client_id** | **str** |  | 
**created** | **str** |  | 
**updated** | **str** |  | 
**uri** | **str** |  | 

## Example

```python
from tms_api_pydantic.models.allowed_redirect import AllowedRedirect

# TODO update the JSON string below
json = "{}"
# create an instance of AllowedRedirect from a JSON string
allowed_redirect_instance = AllowedRedirect.from_json(json)
# print the JSON string representation of the object
print(AllowedRedirect.to_json())

# convert the object into a dict
allowed_redirect_dict = allowed_redirect_instance.to_dict()
# create an instance of AllowedRedirect from a dict
allowed_redirect_from_dict = AllowedRedirect.from_dict(allowed_redirect_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


