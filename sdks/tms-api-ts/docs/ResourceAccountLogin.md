
# ResourceAccountLogin


## Properties

Name | Type
------------ | -------------
`enabled` | boolean
`id` | number
`lastLogin` | string
`rpAccount` | string
`rpId` | string
`tmsIdentity` | string

## Example

```typescript
import type { ResourceAccountLogin } from 'tms-api-ts'

// TODO: Update the object below with actual values
const example = {
  "enabled": null,
  "id": null,
  "lastLogin": null,
  "rpAccount": null,
  "rpId": null,
  "tmsIdentity": null,
} satisfies ResourceAccountLogin

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ResourceAccountLogin
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


