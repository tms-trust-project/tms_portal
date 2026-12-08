
# AccessToken


## Properties

Name | Type
------------ | -------------
`accessToken` | string
`expiresAt` | string
`expiresIn` | number
`idToken` | string
`jti` | string

## Example

```typescript
import type { AccessToken } from 'tms-api-ts'

// TODO: Update the object below with actual values
const example = {
  "accessToken": null,
  "expiresAt": null,
  "expiresIn": null,
  "idToken": null,
  "jti": null,
} satisfies AccessToken

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AccessToken
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


