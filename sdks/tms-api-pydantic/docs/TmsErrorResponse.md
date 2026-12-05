# TmsErrorResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**message** | **str** |  | 
**status** | **str** |  | 

## Example

```python
from tms_api_pydantic.models.tms_error_response import TmsErrorResponse

# TODO update the JSON string below
json = "{}"
# create an instance of TmsErrorResponse from a JSON string
tms_error_response_instance = TmsErrorResponse.from_json(json)
# print the JSON string representation of the object
print(TmsErrorResponse.to_json())

# convert the object into a dict
tms_error_response_dict = tms_error_response_instance.to_dict()
# create an instance of TmsErrorResponse from a dict
tms_error_response_from_dict = TmsErrorResponse.from_dict(tms_error_response_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


