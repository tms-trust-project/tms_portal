import { useEffect, useState } from "react"
import { CheckCircle2Icon, X } from "lucide-react"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { useListProviderLinks } from "@/tms-hooks"
import { clearLinkState, readLinkState } from "@/lib/linkState"

/*
Confirms a resource provider link started from the portal itself (no client app).  The
server only redirects back here after the link is saved, so a state from our own link
means it worked.  A link a client app started gets LinkSuccessAlert instead, which goes on
to offer the delegation.
 */
export function LinkedNotice() {
  // read once: the url is cleaned up right after
  const [linkState] = useState(() => {
    const state = readLinkState(window.location.search)
    return state?.result === "success" && state.providerId && !state.clientName
      ? state
      : null
  })
  const [dismissed, setDismissed] = useState(false)
  const { data: links } = useListProviderLinks()

  useEffect(() => {
    if (linkState) clearLinkState()
  }, [linkState])

  if (!linkState || dismissed) return null

  const link = links
    ?.filter((l) => l.rp_id === linkState.providerId)
    .sort((a, b) => Date.parse(b.last_login) - Date.parse(a.last_login))[0]
  if (!link) return null

  return (
    <Alert className="text-green-700">
      <CheckCircle2Icon />
      <AlertTitle>
        {linkState.providerName ?? link.resource_provider_name} linked
      </AlertTitle>
      <AlertDescription>
        Your TMS account is now linked to{" "}
        <span className="font-medium break-all">{link.rp_account}</span>.
      </AlertDescription>
      <AlertAction>
        <Button
          size="xs"
          variant="ghost"
          aria-label="Dismiss"
          onClick={() => setDismissed(true)}
        >
          <X />
        </Button>
      </AlertAction>
    </Alert>
  )
}
