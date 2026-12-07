
# OpenidConfiguration


## Properties

Name | Type
------------ | -------------
`authorizationEndpoint` | string
`issuer` | string
`jwksUri` | string
`revocationEndpoint` | string
`tokenEndpoint` | string

## Example

```typescript
import type { OpenidConfiguration } from 'tms-api-ts'

// TODO: Update the object below with actual values
const example = {
  "authorizationEndpoint": null,
  "issuer": null,
  "jwksUri": null,
  "revocationEndpoint": null,
  "tokenEndpoint": null,
} satisfies OpenidConfiguration

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OpenidConfiguration
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


