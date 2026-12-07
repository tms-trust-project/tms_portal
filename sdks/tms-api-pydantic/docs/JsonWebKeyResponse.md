# JsonWebKeyResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**alg** | **str** |  | [optional] 
**e** | **str** |  | [optional] 
**kid** | **str** |  | [optional] 
**kty** | **str** |  | 
**n** | **str** |  | [optional] 
**use** | **str** |  | [optional] 

## Example

```python
from tms_api_pydantic.models.json_web_key_response import JsonWebKeyResponse

# TODO update the JSON string below
json = "{}"
# create an instance of JsonWebKeyResponse from a JSON string
json_web_key_response_instance = JsonWebKeyResponse.from_json(json)
# print the JSON string representation of the object
print(JsonWebKeyResponse.to_json())

# convert the object into a dict
json_web_key_response_dict = json_web_key_response_instance.to_dict()
# create an instance of JsonWebKeyResponse from a dict
json_web_key_response_from_dict = JsonWebKeyResponse.from_dict(json_web_key_response_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


