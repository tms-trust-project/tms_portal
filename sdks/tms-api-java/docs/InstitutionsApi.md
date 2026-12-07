# InstitutionsApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**getInstitutionById**](InstitutionsApi.md#getInstitutionById) | **GET** /institutions/{institution_id} | Find an institution by its institution identifier. |
| [**getInstitutionByIdWithHttpInfo**](InstitutionsApi.md#getInstitutionByIdWithHttpInfo) | **GET** /institutions/{institution_id} | Find an institution by its institution identifier. |
| [**listInstitutions**](InstitutionsApi.md#listInstitutions) | **GET** /institutions | List all institutions. |
| [**listInstitutionsWithHttpInfo**](InstitutionsApi.md#listInstitutionsWithHttpInfo) | **GET** /institutions | List all institutions. |



## getInstitutionById

> Institution getInstitutionById(institutionId)

Find an institution by its institution identifier.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.InstitutionsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        InstitutionsApi apiInstance = new InstitutionsApi(defaultClient);
        String institutionId = "institutionId_example"; // String | Institution identifier
        try {
            Institution result = apiInstance.getInstitutionById(institutionId);
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling InstitutionsApi#getInstitutionById");
            System.err.println("Status code: " + e.getCode());
            System.err.println("Reason: " + e.getResponseBody());
            System.err.println("Response headers: " + e.getResponseHeaders());
            e.printStackTrace();
        }
    }
}
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **institutionId** | **String**| Institution identifier | |

### Return type

[**Institution**](Institution.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Institution found |  -  |
| **404** | Institution not found |  -  |
| **500** | Internal error |  -  |

## getInstitutionByIdWithHttpInfo

> ApiResponse<Institution> getInstitutionByIdWithHttpInfo(institutionId)

Find an institution by its institution identifier.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.InstitutionsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        InstitutionsApi apiInstance = new InstitutionsApi(defaultClient);
        String institutionId = "institutionId_example"; // String | Institution identifier
        try {
            ApiResponse<Institution> response = apiInstance.getInstitutionByIdWithHttpInfo(institutionId);
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling InstitutionsApi#getInstitutionById");
            System.err.println("Status code: " + e.getCode());
            System.err.println("Response headers: " + e.getResponseHeaders());
            System.err.println("Reason: " + e.getResponseBody());
            e.printStackTrace();
        }
    }
}
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **institutionId** | **String**| Institution identifier | |

### Return type

ApiResponse<[**Institution**](Institution.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Institution found |  -  |
| **404** | Institution not found |  -  |
| **500** | Internal error |  -  |


## listInstitutions

> List<Institution> listInstitutions()

List all institutions.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.InstitutionsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        InstitutionsApi apiInstance = new InstitutionsApi(defaultClient);
        try {
            List<Institution> result = apiInstance.listInstitutions();
            System.out.println(result);
        } catch (ApiException e) {
            System.err.println("Exception when calling InstitutionsApi#listInstitutions");
            System.err.println("Status code: " + e.getCode());
            System.err.println("Reason: " + e.getResponseBody());
            System.err.println("Response headers: " + e.getResponseHeaders());
            e.printStackTrace();
        }
    }
}
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**List&lt;Institution&gt;**](Institution.md)


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Institutions listed |  -  |
| **500** | Internal error |  -  |

## listInstitutionsWithHttpInfo

> ApiResponse<List<Institution>> listInstitutionsWithHttpInfo()

List all institutions.

### Example

```java
// Import classes:
import com.tms.ApiClient;
import com.tms.ApiException;
import com.tms.ApiResponse;
import com.tms.Configuration;
import com.tms.models.*;
import com.tms.api.InstitutionsApi;

public class Example {
    public static void main(String[] args) {
        ApiClient defaultClient = Configuration.getDefaultApiClient();
        defaultClient.setBasePath("http://localhost:3000");

        InstitutionsApi apiInstance = new InstitutionsApi(defaultClient);
        try {
            ApiResponse<List<Institution>> response = apiInstance.listInstitutionsWithHttpInfo();
            System.out.println("Status code: " + response.getStatusCode());
            System.out.println("Response headers: " + response.getHeaders());
            System.out.println("Response body: " + response.getData());
        } catch (ApiException e) {
            System.err.println("Exception when calling InstitutionsApi#listInstitutions");
            System.err.println("Status code: " + e.getCode());
            System.err.println("Response headers: " + e.getResponseHeaders());
            System.err.println("Reason: " + e.getResponseBody());
            e.printStackTrace();
        }
    }
}
```

### Parameters

This endpoint does not need any parameter.

### Return type

ApiResponse<[**List&lt;Institution&gt;**](Institution.md)>


### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Institutions listed |  -  |
| **500** | Internal error |  -  |

