
# JwkSetResponse


## Properties

Name | Type
------------ | -------------
`keys` | [Array&lt;JsonWebKeyResponse&gt;](JsonWebKeyResponse.md)

## Example

```typescript
import type { JwkSetResponse } from 'tms-api-ts'

// TODO: Update the object below with actual values
const example = {
  "keys": null,
} satisfies JwkSetResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as JwkSetResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


