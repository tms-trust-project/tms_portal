import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Spinner } from "@/components/ui/spinner"

import { CircleAlert, Unplug } from "lucide-react"
import { requestErrorMessage, useUnlinkProvider } from "@/tms-hooks"

/*
Disconnect removes the provider link.  The list refreshes either way; a link that's still
shown after a failure is still on record, so the failure is shown under the button.
 */
export function UnlinkButton({
  providerLinkId,
}: React.PropsWithChildren<{ providerLinkId: number }>) {
  const { mutate, isPending, isError, error } = useUnlinkProvider({
    id: providerLinkId,
  })
  return (
    <div className="flex flex-col items-end gap-2">
      <Button
        variant="destructive"
        disabled={isPending}
        onClick={() => mutate()}
      >
        {isPending ? <Spinner /> : <Unplug className="mr-2 size-4" />}
        Disconnect
      </Button>
      {isError && (
        <Alert variant="destructive" className="max-w-xs text-left">
          <CircleAlert />
          <AlertTitle>Disconnect failed</AlertTitle>
          <AlertDescription>
            The provider couldn&apos;t be disconnected (
            {requestErrorMessage(error)}).
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}
