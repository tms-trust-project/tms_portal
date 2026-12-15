import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { CheckCircle2Icon, InfoIcon } from "lucide-react"
import React, { useEffect, useState } from "react"
import { useDelegateProvider } from "@/tms-hooks/useDelegate"
import {
  useClientState,
  useListDelegations,
  useListProviderLinks,
} from "@/tms-hooks"
import { Spinner } from "@/components/ui/spinner"
import { DelegationCard } from "./DelegationsListing"
import { clearLinkState } from "@/lib/linkState"

// the delegation to offer, when it doesn't come from the url: a client picked on a
// provider's card, for that provider and account
export type DelegationTarget = {
  clientName: string
  returnUri?: string
  providerId: string
  providerName?: string
  rpAccount: string
}

export function LinkSuccessAlert({
  trigger,
  target,
  open,
  onOpenChange,
}: {
  trigger?: React.ReactElement
  target?: DelegationTarget
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  // read once: once the delegation succeeds the link state leaves the url (below), and the
  // open dialog must keep showing the same link and its way back to the gateway
  const currentClientState = useClientState()
  const [urlState] = useState(currentClientState)
  const { clientName, returnUri, providerId, providerName } = target ?? urlState
  const hasLinkSuccess = !target && urlState.hasLinkSuccess

  const [ownOpen, setOwnOpen] = useState(!trigger && hasLinkSuccess)
  const isOpen = open ?? ownOpen
  const setIsOpen = onOpenChange ?? setOwnOpen

  const { data: delegations } = useListDelegations()
  const { data: linkedProviders } = useListProviderLinks()
  // a target names the account; the url's link is the provider's most recent login
  const mostRecentProvider = linkedProviders
    ?.filter(
      (provider) =>
        provider.rp_id === providerId &&
        (!target || provider.rp_account === target.rpAccount)
    )
    .sort(
      (left, right) =>
        Date.parse(right.last_login) - Date.parse(left.last_login)
    )[0]
  const existingDelegation = delegations?.find(
    (delegation) =>
      delegation.client_name === clientName &&
      delegation.rp_id === providerId &&
      (!target || delegation.rp_account === target.rpAccount)
  )

  const { mutate, isSuccess, isError, isPending } = useDelegateProvider({
    clientName: clientName ?? "",
    providerId: providerId ?? "",
    providerAccount: mostRecentProvider?.rp_account ?? "",
  })
  // the delegation is done, so a reload shouldn't offer it again
  useEffect(() => {
    if (isSuccess && !target) clearLinkState({ returnUri, clientName })
  }, [isSuccess, returnUri, clientName, target])
  // the delegation needs the client and the account; the return uri is optional: a client
  // that didn't pass one in gets no "Return to Science Gateway" button
  if (!mostRecentProvider || !clientName) return null

  // useClientState only returns an absolute http(s) returnUri, so this can't throw
  const returnOrigin = returnUri ? new URL(returnUri).origin : undefined
  const confirmDelegation = () => mutate()

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      {trigger && <AlertDialogTrigger render={trigger} />}
      <AlertDialogContent className="data-[size=default]:sm:max-w-xl">
        <AlertDialogHeader>
          <AlertDialogTitle>
            {target ? "Delegate Access" : "Authentication Successful"}
          </AlertDialogTitle>
          <AlertDialogDescription>
            You can now delegate access to resources at{" "}
            {providerName ?? "this provider"} so that they are available to user{" "}
            {mostRecentProvider.rp_account} at {clientName}
            {returnOrigin && ` (${returnOrigin})`}.{" "}
            <strong>
              This action will permit the client to submit jobs and manage data
              on your behalf.
            </strong>
          </AlertDialogDescription>
        </AlertDialogHeader>
        {isSuccess && !!existingDelegation && (
          <Alert className="text-green-700">
            <CheckCircle2Icon />
            <AlertTitle>Delegation successful</AlertTitle>
            <AlertDescription>
              You have successfully delegated {providerName} access to the{" "}
              {clientName} client.
            </AlertDescription>
          </Alert>
        )}

        {existingDelegation && (
          <DelegationCard delegation={existingDelegation} revocable={false} />
        )}

        {!existingDelegation && (
          <Button onClick={confirmDelegation}>
            Confirm Delegation {isPending && <Spinner />}
          </Button>
        )}

        {isError && (
          <Alert className="text-red-700">
            <InfoIcon />
            <AlertTitle>Delegation Error</AlertTitle>
            <AlertDescription>
              An error occurred while attempting to delegate resource access.
            </AlertDescription>
            <AlertAction>
              <Button size="xs" variant="secondary" onClick={confirmDelegation}>
                Try again?
              </Button>
            </AlertAction>
          </Alert>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel>Close Dialog</AlertDialogCancel>
          {returnUri && (
            <Button
              nativeButton={false}
              render={<a href={returnUri}>Return to Science Gateway</a>}
            />
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
