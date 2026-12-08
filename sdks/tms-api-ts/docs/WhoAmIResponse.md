
# WhoAmIResponse


## Properties

Name | Type
------------ | -------------
`idpDisplayName` | any
`name` | any
`organization` | any
`username` | any

## Example

```typescript
import type { WhoAmIResponse } from 'tms-api-ts'

// TODO: Update the object below with actual values
const example = {
  "idpDisplayName": null,
  "name": null,
  "organization": null,
  "username": null,
} satisfies WhoAmIResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WhoAmIResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


