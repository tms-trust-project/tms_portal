import { useQuery } from "@tanstack/react-query"
import { httpClient } from "./httpClient"
import { parseReturnUri } from "./useClientState"

// GET /clients; rp_id is the resource provider the client is registered for
export type TClient = {
  id: string // the client's client_id
  name: string
  rp_id: string | null
  enabled: boolean
  created: string
  updated: string
}

// GET /clients/{client_id}
export type TClientDetails = Omit<TClient, "rp_id"> & {
  allowed_redirects: string[]
}

// the enabled clients registered for a provider
export const clientsForProvider = (
  clients: TClient[] | undefined,
  rpId: string
) => (clients ?? []).filter((client) => client.enabled && client.rp_id === rpId)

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
