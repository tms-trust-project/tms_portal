import { readLinkState } from "@/lib/linkState"

// The return uri ends up in "Open Linked Client Gateway" links and in new URL() calls, so
// only an absolute http(s) url is kept: a malformed one would throw, and a javascript: one
// would run when clicked.
export function parseReturnUri(
  uri: string | null | undefined
): string | undefined {
  if (!uri || !URL.canParse(uri)) return undefined
  const { protocol } = new URL(uri)
  return protocol === "http:" || protocol === "https:" ? uri : undefined
}

export function useClientState() {
  const searchParams = new URLSearchParams(window.location.search)
  // readLinkState ignores a state that isn't ours, e.g. another app's opaque OAuth2 state
  const stateParamJSON = readLinkState(window.location.search)

  const returnUri = parseReturnUri(
    searchParams.get("client_return_uri") ?? stateParamJSON?.returnUri
  )
  const clientName: string | undefined =
    searchParams.get("client_name") ?? stateParamJSON?.clientName
  const hasLinkSuccess = stateParamJSON?.result === "success"

  const providerId: string | undefined = stateParamJSON?.providerId
  const providerName: string | undefined = stateParamJSON?.providerName

  return { returnUri, clientName, providerId, providerName, hasLinkSuccess }
}
