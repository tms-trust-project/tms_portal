
# IdentityProvider


## Properties

Name | Type
------------ | -------------
`clientId` | string
`created` | string
`id` | string
`name` | string
`oauth2TokenUrl` | string
`updated` | string
`userInfoUrl` | string

## Example

```typescript
import type { IdentityProvider } from 'tms-api-ts'

// TODO: Update the object below with actual values
const example = {
  "clientId": null,
  "created": null,
  "id": null,
  "name": null,
  "oauth2TokenUrl": null,
  "updated": null,
  "userInfoUrl": null,
} satisfies IdentityProvider

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IdentityProvider
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


