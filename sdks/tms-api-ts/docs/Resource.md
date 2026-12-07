
# Resource


## Properties

Name | Type
------------ | -------------
`description` | string
`id` | string
`name` | string
`providerAccountId` | string
`providerId` | string
`providerName` | string

## Example

```typescript
import type { Resource } from 'tms-api-ts'

// TODO: Update the object below with actual values
const example = {
  "description": null,
  "id": null,
  "name": null,
  "providerAccountId": null,
  "providerId": null,
  "providerName": null,
} satisfies Resource

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Resource
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


