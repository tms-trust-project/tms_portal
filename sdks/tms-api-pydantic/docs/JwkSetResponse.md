# JwkSetResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**keys** | [**List[JsonWebKeyResponse]**](JsonWebKeyResponse.md) |  | 

## Example

```python
from tms_api_pydantic.models.jwk_set_response import JwkSetResponse

# TODO update the JSON string below
json = "{}"
# create an instance of JwkSetResponse from a JSON string
jwk_set_response_instance = JwkSetResponse.from_json(json)
# print the JSON string representation of the object
print(JwkSetResponse.to_json())

# convert the object into a dict
jwk_set_response_dict = jwk_set_response_instance.to_dict()
# create an instance of JwkSetResponse from a dict
jwk_set_response_from_dict = JwkSetResponse.from_dict(jwk_set_response_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


