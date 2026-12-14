import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { Button } from "@/components/ui/button"
import { isSelectableClient, useListClients } from "@/tms-hooks/useListClients"
import { useClientState } from "@/tms-hooks"

export function ClientSelect() {
  const { clientName } = useClientState()
  const { data: clientListing, isPending, isError } = useListClients()
  // only enabled clients with a uri from the server's clients configuration can be picked
  const selectableClients = clientListing?.filter(isSelectableClient) ?? []
  // anyone can put a client_name in a link, so the banner only names an enabled client the
  // server lists, and shows that client's own name
  const currentClient = clientName
    ? clientListing?.find(
        (client) => client.enabled && client.name === clientName
      )
    : undefined

  function describeClient() {
    if (!clientName) return "No client gateway is selected."
    if (currentClient)
      return `You are currently using client ${currentClient.name}.`
    if (isPending) return null
    if (isError) return "The client gateways couldn't be loaded."
    return "The client gateway in this link isn't recognized."
  }

  return (
    <Alert className="mb-2">
      <AlertTitle>Welcome!</AlertTitle>
      <AlertDescription>
        <span>{describeClient()}</span>
      </AlertDescription>
      <AlertAction>
        {selectableClients.length > 0 && (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline">Select Client</Button>}
            />
            <DropdownMenuContent className="w-fit">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Available Clients</DropdownMenuLabel>
                {selectableClients.map((client) => (
                  <DropdownMenuItem
                    key={client.id}
                    render={
                      // only the client: a client_return_uri (and with it the "Return
                      // to Science Gateway" button) comes only from the gateway itself
                      <a
                        href={`/?client_name=${encodeURIComponent(client.name)}`}
                      >
                        {client.name} ({client.uri})
                      </a>
                    }
                  ></DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </AlertAction>
    </Alert>
  )
}
