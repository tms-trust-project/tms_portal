import { useState } from "react"
import { ChevronDown, Plus, RefreshCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import {
  useClientState,
  useListProviderLinks,
  useListProviders,
} from "@/tms-hooks"
import { authorizationHref } from "@/lib/linkState"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import {
  isLinkableClient,
  useListClients,
  type TClient,
} from "@/tms-hooks/useListClients"
import { UnlinkButton } from "@/components/tms-ui/UnlinkButton"

type ProviderRow = {
  id: string
  name: string
  providerLinkId?: number
}

export function LinkIdentityModal() {
  const { data: providerList } = useListProviders()
  const { data: providerLinkList } = useListProviderLinks()

  const { returnUri, clientName, hasLinkSuccess } = useClientState()
  // a user who came straight to the portal (no client in the url) picks the client to
  // link for from Add Provider's menu; null is "link without a client"
  const [pickedClient, setPickedClient] = useState<TClient | null>(null)
  const cameWithClient = !!clientName
  // the client the links are for: the url's, else the one picked from the menu.  It
  // goes through the provider's login in the link state, so the delegation is offered
  // for it afterwards.
  const linkClient = cameWithClient
    ? { clientName, returnUri }
    : {
        clientName: pickedClient?.name,
        returnUri: pickedClient?.uri ?? undefined,
      }

  const linkedProviderIds = new Set(
    (providerLinkList ?? []).map((link) => link.rp_id)
  )
  const providers: ProviderRow[] = [
    ...(providerLinkList ?? []).map((link) => ({
      id: link.rp_id,
      name: link.resource_provider_name,
      providerLinkId: link.id,
    })),
    ...(providerList ?? [])
      .filter((provider) => !linkedProviderIds.has(provider.id))
      .map((provider) => ({ id: provider.id, name: provider.name })),
  ]

  const [openState, setOpenState] = useState(
    // auto-open on initial visit from gateway, NOT on successful linking.
    !!returnUri && !hasLinkSuccess
  )

  const openFor = (client: TClient | null) => {
    setPickedClient(client)
    setOpenState(true)
  }

  return (
    <Dialog open={openState} onOpenChange={setOpenState}>
      {/* always offered once logged in.  With a client in the url (a gateway, the client
          picker, or the return from a link) it opens the dialog for that client; a user
          who came straight to the portal picks the client first */}
      {cameWithClient ? (
        <DialogTrigger
          render={
            <Button size="sm" variant="outline">
              <Plus /> Add Provider
            </Button>
          }
        />
      ) : (
        <AddProviderMenu onPick={openFor} />
      )}
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Link a New Provider Identity</DialogTitle>
          {linkClient.clientName && (
            <p className="text-sm text-muted-foreground">
              For client {linkClient.clientName}
            </p>
          )}
        </DialogHeader>
        <Separator />
        {providers.map((provider) => {
          const isLinked = provider.providerLinkId !== undefined
          return (
            <div
              key={provider.providerLinkId ?? provider.id}
              className="flex items-center justify-between gap-4"
            >
              <span>
                {provider.name} ({provider.id})
              </span>
              <div className="inline-flex gap-1">
                <Button
                  nativeButton={false}
                  variant={isLinked ? "outline" : undefined}
                  render={
                    <a
                      href={authorizationHref(provider, {
                        returnUri: linkClient.returnUri ?? null,
                        clientName: linkClient.clientName ?? null,
                      })}
                    >
                      {isLinked && <RefreshCcw className="mr-1 size-4" />}
                      {isLinked ? "Refresh" : "Connect"}
                    </a>
                  }
                />
                {provider.providerLinkId !== undefined && (
                  <UnlinkButton providerLinkId={provider.providerLinkId} />
                )}
              </div>
            </div>
          )
        })}

        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
          {returnUri && (
            <Button
              nativeButton={false}
              render={<a href={returnUri}>Return to Science Gateway</a>}
            />
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/*
Add Provider for a user who came straight to the portal: the enabled clients from
/clients (but the portal's own) to link for, so the delegation can follow the link, or
no client at all, as before.
 */
function AddProviderMenu({
  onPick,
}: {
  onPick: (client: TClient | null) => void
}) {
  const { data: clients, isPending, isError } = useListClients()
  const linkableClients = clients?.filter(isLinkableClient) ?? []

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button size="sm" variant="outline">
            <Plus /> Add Provider <ChevronDown />
          </Button>
        }
      />
      <DropdownMenuContent className="w-fit">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Link for a client</DropdownMenuLabel>
          {isPending && (
            <DropdownMenuItem disabled>Loading clients…</DropdownMenuItem>
          )}
          {isError && (
            <DropdownMenuItem disabled>
              The clients couldn&apos;t be loaded
            </DropdownMenuItem>
          )}
          {!isPending && !isError && linkableClients.length === 0 && (
            <DropdownMenuItem disabled>
              No clients are registered
            </DropdownMenuItem>
          )}
          {linkableClients.map((client) => (
            <DropdownMenuItem key={client.id} onClick={() => onPick(client)}>
              {client.name}
              {client.uri && (
                <span className="text-muted-foreground"> ({client.uri})</span>
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => onPick(null)}>
          Link without a client
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
