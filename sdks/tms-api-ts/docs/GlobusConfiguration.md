
# GlobusConfiguration


## Properties

Name | Type
------------ | -------------
`idpLogoutUrl` | string
`redirectIdpDomain` | string

## Example

```typescript
import type { GlobusConfiguration } from 'tms-api-ts'

// TODO: Update the object below with actual values
const example = {
  "idpLogoutUrl": null,
  "redirectIdpDomain": null,
} satisfies GlobusConfiguration

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as GlobusConfiguration
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


