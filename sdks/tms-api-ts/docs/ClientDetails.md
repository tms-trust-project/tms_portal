
# ClientDetails


## Properties

Name | Type
------------ | -------------
`allowedRedirects` | Array&lt;string&gt;
`created` | string
`enabled` | boolean
`id` | string
`name` | string
`updated` | string

## Example

```typescript
import type { ClientDetails } from 'tms-api-ts'

// TODO: Update the object below with actual values
const example = {
  "allowedRedirects": null,
  "created": null,
  "enabled": null,
  "id": null,
  "name": null,
  "updated": null,
} satisfies ClientDetails

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClientDetails
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


