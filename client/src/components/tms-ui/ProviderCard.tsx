import {
  Card,
  CardHeader,
  CardTitle,
  //CardDescription,
  CardContent,
  CardAction,
  CardDescription,
} from "@/components/ui/card"

import { useState } from "react"
import { Building2, ChevronDown, Settings, UserRound } from "lucide-react"
import { type ProviderLink, useClientState } from "@/tms-hooks"
import {
  clientsForProvider,
  useListClients,
  type TClient,
} from "@/tms-hooks/useListClients"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { UnlinkButton } from "./UnlinkButton"
import { LinkSuccessAlert } from "./LinkSuccessAlert"
import { setPickedReturnUri } from "@/lib/pickedClient"
import { Button } from "../ui/button"

export function ProviderCard({
  provider,
  children,
}: React.PropsWithChildren<{ provider: ProviderLink; identity?: string }>) {
  // only after linking an identity for a gateway, the same case LinkSuccessAlert handles,
  // and only on the card of the provider just linked: the dialog delegates that provider
  const { hasLinkSuccess, providerId } = useClientState()
  const canManage = hasLinkSuccess && providerId === provider.rp_id
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <CardTitle className="min-w-0 gap-2">
          <p className="flex items-center gap-1">
            <Building2 className="mr-1 inline" />
            <span>{provider.resource_provider_name}</span>
          </p>
          {/* <p>{provider.description}</p> */}
        </CardTitle>
        <CardDescription className="flex min-w-0 gap-2">
          <UserRound />
          <span className="break-all">{provider.rp_account}</span>
        </CardDescription>

        <CardAction>
          <UnlinkButton providerLinkId={provider.id} />
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          <h2 className="text-base font-semibold">
            Current Delegations{" "}
            {canManage && (
              <LinkSuccessAlert
                trigger={
                  <Button variant="outline" size="sm" className="ml-1">
                    <Settings />
                    Manage
                  </Button>
                }
              />
            )}{" "}
            <SelectClientMenu provider={provider} />
          </h2>

          <p className="text-sm text-muted-foreground">
            View and manage delegations associated with this resource provider.
          </p>
        </div>

        {children}
      </CardContent>
    </Card>
  )
}

/*
Delegates this provider link to a client: the enabled clients registered for the provider
(clients.rp_id).  Picking one opens the delegation dialog for that client and this card's
account.  The server only delegates after a recent login to the provider, so an old link
may have to be refreshed first (the dialog then reports the error).
 */
function SelectClientMenu({ provider }: { provider: ProviderLink }) {
  const { data: clients, isPending, isError } = useListClients()
  const providerClients = clientsForProvider(clients, provider.rp_id)
  const [picked, setPicked] = useState<TClient | null>(null)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="outline" size="sm" className="ml-1">
              Select Client <ChevronDown />
            </Button>
          }
        />
        <DropdownMenuContent className="w-fit">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Delegate to a client</DropdownMenuLabel>
            {isPending && (
              <DropdownMenuItem disabled>Loading clients…</DropdownMenuItem>
            )}
            {isError && (
              <DropdownMenuItem disabled>
                The clients couldn&apos;t be loaded
              </DropdownMenuItem>
            )}
            {!isPending && !isError && providerClients.length === 0 && (
              <DropdownMenuItem disabled>
                No clients are registered for this provider
              </DropdownMenuItem>
            )}
            {providerClients.map((client) => (
              <DropdownMenuItem
                key={client.id}
                onClick={() => {
                  setPicked(client)
                  // the page's Return to Science Gateway button leads to it
                  setPickedReturnUri(client.uri)
                }}
              >
                {client.name}
                {client.uri && (
                  <span className="text-muted-foreground"> ({client.uri})</span>
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      {picked && (
        <LinkSuccessAlert
          key={picked.id}
          target={{
            clientName: picked.name,
            returnUri: picked.uri ?? undefined,
            providerId: provider.rp_id,
            providerName: provider.resource_provider_name,
            rpAccount: provider.rp_account,
          }}
          open
          onOpenChange={(open) => {
            if (!open) setPicked(null)
          }}
        />
      )}
    </>
  )
}
