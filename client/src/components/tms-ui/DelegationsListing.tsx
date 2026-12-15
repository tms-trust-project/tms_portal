import React from "react"
import { useMutationState } from "@tanstack/react-query"
import {
  deleteDelegationKey,
  revokeErrorMessage,
  useClientState,
  useDeleteDelegation,
  useListDelegations,
  type DeleteDelegationMeta,
  type Delegation,
} from "@/tms-hooks"
import {
  Card,
  CardHeader,
  CardTitle,
  //CardDescription,
  CardContent,
  CardAction,
} from "@/components/ui/card"

import { Badge } from "@/components/ui/badge"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "../ui/alert"
import { CircleAlert, InfoIcon, Unplug, X } from "lucide-react"
import { useListClients } from "@/tms-hooks/useListClients"
import { parseReturnUri } from "@/tms-hooks/useClientState"
import { Button } from "../ui/button"
import { Spinner } from "../ui/spinner"

/*
The address of a delegation's client gateway: for the client the gateway sent the user
from, the client_return_uri it passed; for any other, the client's configured uri from
/clients.  Only an absolute http(s) address counts.  "unknown" while /clients loads or if
it fails, so the card doesn't claim the client has none.
 */
function useClientGatewayUri(
  delegation: Delegation
): string | "none" | "unknown" {
  const { returnUri: gatewayReturnUri, clientName } = useClientState()
  const { data: clients, isSuccess } = useListClients()
  if (gatewayReturnUri && clientName === delegation.client_name)
    return gatewayReturnUri
  if (!isSuccess) return "unknown"
  const client = clients?.find(({ id }) => id === delegation.client_id)
  return parseReturnUri(client?.uri) ?? "none"
}

// revocable: false leaves out Revoke and returnable: false leaves out Open Linked Client
// Gateway (or its "no URI" note), both for the delegation dialog, which only confirms the delegation; both are on
// the provider's card
export function DelegationCard({
  delegation,
  revocable = true,
  returnable = true,
}: {
  delegation: Delegation
  revocable?: boolean
  returnable?: boolean
}) {
  const expiration = new Date(delegation.expires_at)
  const hasValidExpiration = !Number.isNaN(expiration.getTime())
  const [currentDate] = React.useState(() => Date.now())
  const expired = hasValidExpiration && expiration.getTime() < currentDate
  const {
    mutate: deleteDelegation,
    isPending,
    isError,
    error,
  } = useDeleteDelegation({
    clientName: delegation.client_name,
    id: delegation.id,
    rpId: delegation.rp_id,
  })
  const gatewayUri = useClientGatewayUri(delegation)
  const showGateway = returnable && gatewayUri !== "unknown"

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-2">
          <CardTitle className="truncate">{delegation.client_name}</CardTitle>
          <Badge variant={expired ? "destructive" : "default"}>
            {hasValidExpiration ? (expired ? "Expired" : "Active") : "Unknown"}
          </Badge>
        </div>

        {(revocable || showGateway) && (
          <CardAction className="flex items-center gap-2">
            {showGateway &&
              (gatewayUri === "none" ? (
                <p className="text-xs text-muted-foreground italic">
                  Client has no specified URI.
                </p>
              ) : (
                <Button
                  size="sm"
                  className="bg-green-600 text-white hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600"
                  nativeButton={false}
                  render={<a href={gatewayUri}>Open Linked Gateway</a>}
                />
              ))}
            {revocable && (
              <Button
                variant="destructive"
                size="sm"
                disabled={isPending}
                onClick={() => deleteDelegation()}
              >
                {isPending ? <Spinner /> : <Unplug className="mr-2 size-4" />}
                Revoke
              </Button>
            )}
          </CardAction>
        )}
      </CardHeader>

      <CardContent className="space-y-3">
        {/* the list refreshes after a failure too, so a delegation that's still shown is
            still on record: the revoke didn't happen */}
        {isError && (
          <Alert variant="destructive">
            <CircleAlert />
            <AlertTitle>Revoke failed</AlertTitle>
            <AlertDescription>
              The delegation to {delegation.client_name} couldn't be revoked (
              {revokeErrorMessage(error)}).
            </AlertDescription>
          </Alert>
        )}
        {/* <div className="flex flex-col gap-3 text-sm sm:flex-row sm:gap-6"> */}
        <div className="flex flex-wrap gap-6">
          {[
            ["Created", delegation.created],
            ["Updated", delegation.updated],
            ["Expires", delegation.expires_at],
          ].map(([label, value]) => (
            <div key={label} className="shrink-0">
              <p className="text-xs font-medium text-muted-foreground">
                {label}
              </p>
              <time dateTime={value} className="mt-1 block text-nowrap">
                {formatDate(value)}
              </time>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function formatDate(value: string) {
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(date)
}

/*
A provider card's delegations: the ones of that provider and account.  /delegations lists
all of the user's delegations, so without a provider every card would show every one.
Leaving both out lists them all.
 */
export function DelegationsListing({
  providerId,
  rpAccount,
}: {
  providerId?: string
  rpAccount?: string
} = {}) {
  const { data: allDelegations } = useListDelegations()
  const delegations = allDelegations?.filter(
    (delegation) =>
      (providerId === undefined || delegation.rp_id === providerId) &&
      (rpAccount === undefined || delegation.rp_account === rpAccount)
  )

  if (!delegations) return null
  const revokeNotices = (
    <RevokedWithErrorNotices
      providerId={providerId}
      listedIds={new Set(allDelegations?.map((d) => d.id))}
    />
  )
  if (delegations.length === 0)
    return (
      <>
        {revokeNotices}
        <Alert>
          <InfoIcon />
          <AlertTitle>No current delegations</AlertTitle>
          <AlertDescription>
            According to our records, you have not delegated access to resources
            from this provider.
          </AlertDescription>
        </Alert>
      </>
    )
  return (
    <>
      {revokeNotices}
      <ul>
        {delegations.map((d) => (
          <DelegationCard key={d.id} delegation={d} />
        ))}
      </ul>
    </>
  )
}

/*
A revoke whose request failed, but whose delegation is no longer listed once the list has
refreshed: the server did revoke it (or it was already gone) and still reported an error.
Its card is gone with it, so the error is reported here instead, from the mutation cache,
until it's dismissed.
 */
function RevokedWithErrorNotices({
  providerId,
  listedIds,
}: {
  providerId?: string
  listedIds: Set<number>
}) {
  const failedRevokes = useMutationState({
    filters: { mutationKey: deleteDelegationKey, status: "error" },
    select: (mutation) => ({
      meta: mutation.meta as DeleteDelegationMeta | undefined,
      error: mutation.state.error,
      submittedAt: mutation.state.submittedAt,
    }),
  })
  const [dismissed, setDismissed] = React.useState<Set<number>>(new Set())

  const notices = failedRevokes.filter(
    ({ meta, submittedAt }) =>
      meta &&
      !listedIds.has(meta.id) &&
      (providerId === undefined || meta.rpId === providerId) &&
      !dismissed.has(submittedAt)
  )
  if (notices.length === 0) return null

  return notices.map(({ meta, error, submittedAt }) => (
    <Alert key={submittedAt} variant="destructive" className="mb-2">
      <CircleAlert />
      <AlertTitle>Revoke reported an error</AlertTitle>
      <AlertDescription>
        Revoking the delegation to {meta?.clientName} failed (
        {revokeErrorMessage(error)}), but it&apos;s no longer on record, so it
        was revoked.
      </AlertDescription>
      <AlertAction>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Dismiss"
          onClick={() =>
            setDismissed((previous) => new Set(previous).add(submittedAt))
          }
        >
          <X />
        </Button>
      </AlertAction>
    </Alert>
  ))
}
