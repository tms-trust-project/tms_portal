import { useQuery } from "@tanstack/react-query"
import { httpClient } from "./httpClient"

// GET /clients.  description and uri come from the server's clients configuration file
// and are null for a client it doesn't configure; rp_id is null for a client that isn't
// registered for a resource provider.
export type TClient = {
  id: string // the client's client_id
  name: string
  description: string | null
  uri: string | null
  rp_id: string | null // the resource provider the client is registered for
  enabled: boolean
  created: string
  updated: string
}

// the clients a user can delegate a linked provider's access to: the enabled clients
// registered for that provider (clients.rp_id)
export const clientsForProvider = (
  clients: TClient[] | undefined,
  rpId: string
) => (clients ?? []).filter((client) => client.enabled && client.rp_id === rpId)

const fetchClients = async () => {
  const { data } = await httpClient.get<{ result: TClient[] }>("/clients")
  return data?.result
}

export function useListClients() {
  return useQuery({ queryKey: ["clients"], queryFn: () => fetchClients() })
}
