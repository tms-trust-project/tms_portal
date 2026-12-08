# GlobusConfiguration


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**idp_logout_url** | **str** |  | 
**redirect_idp_domain** | **str** |  | 

## Example

```python
from tms_api_pydantic.models.globus_configuration import GlobusConfiguration

# TODO update the JSON string below
json = "{}"
# create an instance of GlobusConfiguration from a JSON string
globus_configuration_instance = GlobusConfiguration.from_json(json)
# print the JSON string representation of the object
print(GlobusConfiguration.to_json())

# convert the object into a dict
globus_configuration_dict = globus_configuration_instance.to_dict()
# create an instance of GlobusConfiguration from a dict
globus_configuration_from_dict = GlobusConfiguration.from_dict(globus_configuration_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


