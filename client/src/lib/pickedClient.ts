import { useSyncExternalStore } from "react"
import { parseReturnUri } from "@/tms-hooks/useClientState"

/*
The web address of the client last picked on a provider card's Select Client menu, for the
page's Return to Science Gateway button when the url names no gateway.  Only an absolute
http(s) address is kept; picking a client without one clears it.  It lasts until the page
reloads.
 */
let pickedReturnUri: string | undefined
const listeners = new Set<() => void>()

export function setPickedReturnUri(uri: string | null | undefined) {
  pickedReturnUri = parseReturnUri(uri)
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function usePickedReturnUri() {
  return useSyncExternalStore(subscribe, () => pickedReturnUri)
}
