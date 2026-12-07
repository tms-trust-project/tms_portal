# OpenidConfiguration


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**authorization_endpoint** | **str** |  | 
**issuer** | **str** |  | 
**jwks_uri** | **str** |  | 
**revocation_endpoint** | **str** |  | 
**token_endpoint** | **str** |  | 

## Example

```python
from tms_api_pydantic.models.openid_configuration import OpenidConfiguration

# TODO update the JSON string below
json = "{}"
# create an instance of OpenidConfiguration from a JSON string
openid_configuration_instance = OpenidConfiguration.from_json(json)
# print the JSON string representation of the object
print(OpenidConfiguration.to_json())

# convert the object into a dict
openid_configuration_dict = openid_configuration_instance.to_dict()
# create an instance of OpenidConfiguration from a dict
openid_configuration_from_dict = OpenidConfiguration.from_dict(openid_configuration_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


