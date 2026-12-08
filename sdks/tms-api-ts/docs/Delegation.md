
# Delegation


## Properties

Name | Type
------------ | -------------
`clientId` | string
`clientName` | string
`created` | string
`expiresAt` | string
`id` | number
`rpAccount` | string
`rpId` | string
`tmsIdentity` | string
`updated` | string

## Example

```typescript
import type { Delegation } from 'tms-api-ts'

// TODO: Update the object below with actual values
const example = {
  "clientId": null,
  "clientName": null,
  "created": null,
  "expiresAt": null,
  "id": null,
  "rpAccount": null,
  "rpId": null,
  "tmsIdentity": null,
  "updated": null,
} satisfies Delegation

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Delegation
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


