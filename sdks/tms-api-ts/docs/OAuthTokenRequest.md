
# OAuthTokenRequest


## Properties

Name | Type
------------ | -------------
`clientId` | string
`clientSecret` | string
`code` | string
`grantType` | [GrantType](GrantType.md)
`redirectUri` | string
`refreshToken` | string

## Example

```typescript
import type { OAuthTokenRequest } from 'tms-api-ts'

// TODO: Update the object below with actual values
const example = {
  "clientId": null,
  "clientSecret": null,
  "code": null,
  "grantType": null,
  "redirectUri": null,
  "refreshToken": null,
} satisfies OAuthTokenRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OAuthTokenRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


