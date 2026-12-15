import { useQuery } from "@tanstack/react-query"
import { httpClient } from "./httpClient"
import { parseReturnUri } from "./useClientState"

// GET /clients
export type TClient = {
  id: string // the client's client_id
  name: string
  enabled: boolean
  created: string
  updated: string
}

// GET /clients/{client_id}
export type TClientDetails = TClient & {
  allowed_redirects: string[]
}

// the portal's own client (the server's CLIENT_ID_TMS)
export const TMS_CLIENT_ID = "tms"

// the clients a provider link can be delegated to: every enabled client but the portal's own
export const delegatableClients = (clients: TClient[] | undefined) =>
  (clients ?? []).filter(
    (client) => client.enabled && client.id !== TMS_CLIENT_ID
  )

// a client's gateway: the origin of its first http(s) allowed redirect
export function gatewayUriFromRedirects(redirects: string[] | undefined) {
  for (const redirect of redirects ?? []) {
    const uri = parseReturnUri(redirect)
    if (uri) return new URL(uri).origin
  }
  return undefined
}

const fetchClients = async () => {
  const { data } = await httpClient.get<{ result: TClient[] }>("/clients")
  return data?.result
}

const fetchClientDetails = async (clientId: string) => {
  const { data } = await httpClient.get<{ result: TClientDetails }>(
    `/clients/${encodeURIComponent(clientId)}`
  )
  return data?.result
}

export function useListClients() {
  return useQuery({ queryKey: ["clients"], queryFn: () => fetchClients() })
}

export function useClientDetails(clientId: string, enabled = true) {
  return useQuery({
    queryKey: ["clients", clientId],
    queryFn: () => fetchClientDetails(clientId),
    enabled,
  })
}
