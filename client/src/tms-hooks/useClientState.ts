import { readLinkState } from "@/lib/linkState"

// only absolute http(s): it goes into links and new URL()
export function parseReturnUri(
  uri: string | null | undefined
): string | undefined {
  if (!uri || !URL.canParse(uri)) return undefined
  const { protocol } = new URL(uri)
  return protocol === "http:" || protocol === "https:" ? uri : undefined
}

export function useClientState() {
  const searchParams = new URLSearchParams(window.location.search)
  // ignores another app's OAuth2 state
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
