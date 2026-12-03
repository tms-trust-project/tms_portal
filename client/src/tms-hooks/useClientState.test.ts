import { useClientState } from "./useClientState"

const visit = (query: string) => window.history.replaceState(null, "", query)

describe("useClientState", () => {
  afterEach(() => visit("/"))

  test("reads the client from the query params", () => {
    visit("/?client_return_uri=https%3A%2F%2Fgw.example%2F&client_name=GW")
    expect(useClientState()).toEqual({
      returnUri: "https://gw.example/",
      clientName: "GW",
      providerId: undefined,
      providerName: undefined,
      hasLinkSuccess: false,
    })
  })

  test("reads a successful link from the state param", () => {
    const state = {
      result: "success",
      returnUri: "https://gw.example/",
      clientName: "GW",
      providerId: "tacc",
      providerName: "TACC",
    }
    visit(`/?state=${encodeURIComponent(JSON.stringify(state))}`)
    expect(useClientState()).toEqual({
      returnUri: "https://gw.example/",
      clientName: "GW",
      providerId: "tacc",
      providerName: "TACC",
      hasLinkSuccess: true,
    })
  })

  test.each(["not-json", "%7B", "null", "42", '"text"'])(
    "ignores a state param that isn't a JSON object: %s",
    (state) => {
      visit(`/?state=${state}&client_name=GW`)
      expect(useClientState()).toEqual({
        returnUri: undefined,
        clientName: "GW",
        providerId: undefined,
        providerName: undefined,
        hasLinkSuccess: false,
      })
    }
  )
})
