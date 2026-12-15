import { useState } from "react"
import { Plus, RefreshCcw } from "lucide-react"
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

import { Separator } from "@/components/ui/separator"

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
  // the client the links are for, when the url names one (a gateway, or the return from
  // a link).  A user who came straight to the portal links without one, and picks the
  // client to delegate to on the provider's card afterwards.
  const linkClient = { clientName, returnUri }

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

  return (
    <Dialog open={openState} onOpenChange={setOpenState}>
      {/* always offered once logged in: a user who came straight to the portal links
          here too, not only one sent by a client app */}
      <DialogTrigger
        render={
          <Button size="sm" variant="outline">
            <Plus /> Add Provider
          </Button>
        }
      />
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
