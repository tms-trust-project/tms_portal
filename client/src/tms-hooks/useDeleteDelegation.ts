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

// prefix of every revoke's mutation key
export const deleteDelegationKey = ["deleteDelegation"] as const

// a revoke's mutation meta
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
    // refresh after a failure too: the delete may still have happened
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: ["delegations"] }),
  })
}

// a short reason for a failed request
export function requestErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    if (!error.response) return "the server didn't answer"
    const { status, statusText } = error.response
    return `the server answered ${status}${statusText ? ` ${statusText}` : ""}`
  }
  return error instanceof Error ? error.message : "unknown error"
}
