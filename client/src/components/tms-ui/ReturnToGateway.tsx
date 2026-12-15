import { ArrowLeft } from "lucide-react"
import { useClientState } from "@/tms-hooks"
import { usePickedReturnUri } from "@/lib/pickedClient"
import { Button } from "../ui/button"

/*
The way back to a gateway: the client_return_uri the gateway that sent the user here
passed (directly, or through a provider link's state; it stays in the url after a
delegation), or else the web address of the client last picked on a provider card.  Both
are absolute http(s) addresses.
 */
export function ReturnToGateway() {
  const { returnUri: gatewayReturnUri } = useClientState()
  const pickedReturnUri = usePickedReturnUri()
  const returnUri = gatewayReturnUri ?? pickedReturnUri
  if (!returnUri) return null

  return (
    <Button
      size="sm"
      nativeButton={false}
      render={
        <a href={returnUri}>
          <ArrowLeft /> Return to Science Gateway
        </a>
      }
    />
  )
}
