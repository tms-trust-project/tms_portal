type LinkState = {
  result?: string
  returnUri?: string
  clientName?: string
  providerName?: string
  providerId?: string
}

// The state param is ours (LinkIdentityModal writes it), but anyone can put something else
// in the url, and the hook runs on every signed in page, so a bad one is just ignored.
function parseLinkState(stateParam: string | null): LinkState | null {
  if (!stateParam) return null
  try {
    const parsed: unknown = JSON.parse(stateParam)
    return parsed !== null && typeof parsed === "object"
      ? (parsed as LinkState)
      : null
  } catch {
    return null
  }
}

// The return uri ends up in "Return to Science Gateway" links and in new URL() calls, so
// only an absolute http(s) url is kept: a malformed one would throw, and a javascript: one
// would run when clicked.
function parseReturnUri(uri: string | null | undefined): string | undefined {
  if (!uri || !URL.canParse(uri)) return undefined
  const { protocol } = new URL(uri)
  return protocol === "http:" || protocol === "https:" ? uri : undefined
}

export function useClientState() {
  const searchParams = new URLSearchParams(window.location.search)
  const stateParamJSON = parseLinkState(searchParams.get("state"))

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
