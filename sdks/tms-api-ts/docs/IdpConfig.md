
# IdpConfig


## Properties

Name | Type
------------ | -------------
`globus` | [GlobusConfiguration](GlobusConfiguration.md)

## Example

```typescript
import type { IdpConfig } from 'tms-api-ts'

// TODO: Update the object below with actual values
const example = {
  "globus": null,
} satisfies IdpConfig

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IdpConfig
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


