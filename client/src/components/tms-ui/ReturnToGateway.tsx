import { ArrowLeft } from "lucide-react"
import { useClientState } from "@/tms-hooks"
import { Button } from "../ui/button"

/*
The way back to the gateway that sent the user here: shown only when the gateway passed
its client_return_uri (directly, or through a provider link's state; it stays in the url
after a delegation).  useClientState only returns an absolute http(s) uri.
 */
export function ReturnToGateway() {
  const { returnUri } = useClientState()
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
