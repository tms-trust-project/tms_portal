import { authorizationHref, clearLinkState, readLinkState } from "./linkState"

describe("readLinkState", () => {
  test("reads the portal's own link state", () => {
    const search = `?state=${encodeURIComponent(
      JSON.stringify({ result: "success", providerId: "tacc" })
    )}`
    expect(readLinkState(search)).toEqual({
      result: "success",
      providerId: "tacc",
    })
  })

  test.each([
    ["no state", ""],
    ["another app's opaque state", "?state=abc123"],
    ["malformed JSON", "?state=%7B%22result%22"],
    ["a JSON string", `?state=${encodeURIComponent('"text"')}`],
    ["a JSON array", `?state=${encodeURIComponent("[1]")}`],
    ["JSON null", "?state=null"],
  ])("returns null for %s", (_, search) => {
    expect(readLinkState(search)).toBeNull()
  })
})

describe("clearLinkState", () => {
  afterEach(() => window.history.replaceState({}, "", "/"))

  test("drops only the state from the url", () => {
    window.history.replaceState({}, "", "/?state=x&keep=1")
    clearLinkState()
    expect(window.location.search).toBe("?keep=1")
  })
})

describe("authorizationHref", () => {
  test("encodes the state and leaves out an absent client", () => {
    const href = authorizationHref(
      { id: "tacc", name: "TACC & Friends" },
      { returnUri: null, clientName: null }
    )
    const url = new URL(href, window.location.origin)
    expect(url.pathname).toBe("/resources/providers/authorize")
    expect(url.searchParams.get("redirect_url")).toBe(window.location.origin)
    expect(JSON.parse(url.searchParams.get("state") ?? "null")).toEqual({
      result: "success",
      providerId: "tacc",
      providerName: "TACC & Friends",
    })
  })
})
