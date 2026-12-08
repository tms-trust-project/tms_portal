# InstitutionsApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**getInstitutionById**](InstitutionsApi.md#getinstitutionbyid) | **GET** /institutions/{institution_id} | Find an institution by its institution identifier. |
| [**listInstitutions**](InstitutionsApi.md#listinstitutions) | **GET** /institutions | List all institutions. |



## getInstitutionById

> Institution getInstitutionById(institutionId)

Find an institution by its institution identifier.

### Example

```ts
import {
  Configuration,
  InstitutionsApi,
} from 'tms-api-ts';
import type { GetInstitutionByIdRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new InstitutionsApi();

  const body = {
    // string | Institution identifier
    institutionId: institutionId_example,
  } satisfies GetInstitutionByIdRequest;

  try {
    const data = await api.getInstitutionById(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **institutionId** | `string` | Institution identifier | [Defaults to `undefined`] |

### Return type

[**Institution**](Institution.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Institution found |  -  |
| **404** | Institution not found |  -  |
| **500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listInstitutions

> Array&lt;Institution&gt; listInstitutions()

List all institutions.

### Example

```ts
import {
  Configuration,
  InstitutionsApi,
} from 'tms-api-ts';
import type { ListInstitutionsRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new InstitutionsApi();

  try {
    const data = await api.listInstitutions();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**Array&lt;Institution&gt;**](Institution.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Institutions listed |  -  |
| **500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

