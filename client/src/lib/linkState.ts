/*
The state the portal sends through a resource provider link
(/resources/providers/authorize).  The server hands it back unchanged as ?state= when it
redirects to the portal after the link.  Another app's OAuth2 login can also put its own,
opaque state in the url (see authorizeRequest.ts), so anything that isn't one of ours is
ignored instead of breaking the page.
 */
export type LinkState = {
  result?: string
  providerId?: string
  providerName?: string
  returnUri?: string
  clientName?: string
}

export function readLinkState(search: string): LinkState | null {
  const raw = new URLSearchParams(search).get("state")
  if (!raw) return null
  try {
    const state: unknown = JSON.parse(raw)
    return state && typeof state === "object" && !Array.isArray(state)
      ? (state as LinkState)
      : null
  } catch {
    return null
  }
}

/*
drops ?state= from the address bar, so a reload doesn't report the link again.  A link a
gateway started carries that gateway only in the state, so the gateway's return uri and
name, when given, go back in the url as client_return_uri and client_name: the page still
knows which gateway the user came from (and can send them back), it just stops reporting
the link.
 */
export function clearLinkState({
  returnUri,
  clientName,
}: { returnUri?: string; clientName?: string } = {}) {
  const url = new URL(window.location.href)
  if (!url.searchParams.has("state")) return
  url.searchParams.delete("state")
  if (returnUri && !url.searchParams.has("client_return_uri"))
    url.searchParams.set("client_return_uri", returnUri)
  if (clientName && !url.searchParams.has("client_name"))
    url.searchParams.set("client_name", clientName)
  window.history.replaceState(window.history.state, "", url)
}

export function authorizationHref(
  provider: { id: string; name: string },
  {
    returnUri,
    clientName,
  }: { returnUri: string | null; clientName: string | null }
) {
  const state: LinkState = {
    result: "success",
    providerId: provider.id,
    providerName: provider.name,
    returnUri: returnUri ?? undefined,
    clientName: clientName ?? undefined,
  }
  const params = new URLSearchParams({
    provider_id: provider.id,
    redirect_url: window.location.origin,
    state: JSON.stringify(state),
  })
  return `/resources/providers/authorize?${params}`
}
