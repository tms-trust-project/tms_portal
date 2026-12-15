/*
The portal's own login link.  Each value is URL encoded, so a redirect uri with its own
query string can't spill into the login's parameters.  /login requires an institution:
Globus sends the user straight to the institution's login page (redirect_idp_domain) and
requires an identity from its domain (session_required_single_domain), and the server checks
the identity again when Globus redirects back.  A login without an institution, or with one
that's unknown, disabled or has no Globus domain, comes back to the sign in page with
?error=<code> instead.
The redirect uri is the one the client was built with.  Without one the link leaves it out,
and the server sends the login back to its own REDIRECT_URI.
A gateway's client_return_uri and client_name are passed on; a return uri needs a name.
 */
export type LoginClient = { returnUri?: string; clientName?: string }

export function loginHref(
  institutionId: string,
  redirectUri: string | null = __REDIRECT_URI__,
  { returnUri, clientName }: LoginClient = {}
) {
  const params = new URLSearchParams({ idp_id: "globus_idp" })
  if (redirectUri) params.set("redirect_uri", redirectUri)
  params.set("institution", institutionId)
  if (clientName) {
    if (returnUri) params.set("client_return_uri", returnUri)
    params.set("client_name", clientName)
  }
  return `/login?${params}`
}
