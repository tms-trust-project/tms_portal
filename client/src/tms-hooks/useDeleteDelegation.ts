import { isAxiosError } from "axios"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { httpClient } from "./httpClient"

const deleteDelegation = async ({
  clientName,
  id,
}: {
  clientName: string
  id: number
}) => {
  await httpClient.delete(
    `/delegations/${encodeURIComponent(clientName)}/${id}`
  )
}

// every revoke's mutation key starts with this, so a listing can find failed revokes in
// the mutation cache after the card that started one is gone (see DelegationsListing)
export const deleteDelegationKey = ["deleteDelegation"] as const

// what a revoke's mutation carries, for showing its failure once its card is gone
export type DeleteDelegationMeta = {
  id: number
  clientName: string
  rpId?: string
}

export const useDeleteDelegation = ({
  clientName,
  id,
  rpId,
}: {
  clientName: string
  id: number
  rpId?: string
}) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: [...deleteDelegationKey, id],
    meta: { id, clientName, rpId } satisfies DeleteDelegationMeta,
    mutationFn: () => deleteDelegation({ clientName, id }),
    // refresh after a failure too: a request that errored may still have deleted the
    // delegation (or it was already gone), and the list must show what the server has
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: ["delegations"] }),
  })
}

// a short reason for a failed request (revoke, disconnect), for the alerts that report it
export function requestErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    if (!error.response) return "the server didn't answer"
    const { status, statusText } = error.response
    return `the server answered ${status}${statusText ? ` ${statusText}` : ""}`
  }
  return error instanceof Error ? error.message : "unknown error"
}
