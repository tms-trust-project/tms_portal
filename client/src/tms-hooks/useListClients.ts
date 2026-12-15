import { useQuery } from "@tanstack/react-query"
import { httpClient } from "./httpClient"

// GET /clients.  description and uri come from the server's clients configuration file
// and are null for a client it doesn't configure.
export type TClient = {
  id: string // the client's client_id
  name: string
  description: string | null
  uri: string | null
  enabled: boolean
  created: string
  updated: string
}

// the clients the picker can send the user to
export type TSelectableClient = TClient & { uri: string }

export const isSelectableClient = (
  client: TClient
): client is TSelectableClient => client.enabled && !!client.uri

// the portal's own client: a user links and delegates for other clients, never for it
export const PORTAL_CLIENT_ID = "tms"

// the clients a user who came straight to the portal can link for (Add Provider's
// menu): every enabled client but the portal's own, with or without a uri.  A client
// without a uri just has no "Return to Science Gateway" button.
export const isLinkableClient = (client: TClient) =>
  client.enabled && client.id !== PORTAL_CLIENT_ID

const fetchClients = async () => {
  const { data } = await httpClient.get<{ result: TClient[] }>("/clients")
  return data?.result
}

export function useListClients() {
  return useQuery({ queryKey: ["clients"], queryFn: () => fetchClients() })
}
