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
  const { data: clientListing } = useListClients()
  // only enabled clients with a uri from the server's clients configuration can be picked
  const selectableClients = clientListing?.filter(isSelectableClient) ?? []

  return (
    <Alert className="mb-2">
      <AlertTitle>Welcome!</AlertTitle>
      <AlertDescription>
        {clientName ? (
          <span>You are currently using client {clientName}.</span>
        ) : (
          <span>No client gateway is selected.</span>
        )}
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
                      <a
                        href={`/?client_return_uri=${encodeURIComponent(client.uri)}&client_name=${encodeURIComponent(client.name)}`}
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
