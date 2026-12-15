import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { http, HttpResponse } from "msw"
import { delegations } from "@/stubs/collections"
import { server } from "@/stubs/server"
import { setPickedReturnUri, usePickedReturnUri } from "@/lib/pickedClient"
import { ProviderCard } from "../ProviderCard"
import { renderWithQueryClient } from "./renderWithQueryClient"

const returnUri = "https://gateway.example/jobs/?mode=success"
const linkState = {
  result: "success",
  returnUri,
  clientName: "Link Test",
  providerName: "TACC",
  providerId: "tacc",
}

const providerLink = {
  id: 110,
  tms_identity: "dbddf86d-a94e-4dc8-aa3e-19fe8a58fa7f@globus",
  rp_account: "jarosenb@tacc",
  rp_id: "tacc",
  resource_provider_name: "TACC Resource Provider",
  last_login: "2026-09-18T16:41:52.290532+00:00",
  enabled: true,
}

describe("ProviderCard", () => {
  test("Renders manage button when state param is set", async () => {
    window.history.replaceState(
      {},
      "",
      `/?state=${encodeURIComponent(JSON.stringify(linkState))}`
    )

    renderWithQueryClient(<ProviderCard provider={providerLink} />)

    expect(
      await screen.findByRole("button", { name: /Manage/ })
    ).toBeInTheDocument()
  })

  test("Renders no manage button when the link didn't succeed", async () => {
    window.history.replaceState(
      {},
      "",
      `/?state=${encodeURIComponent(JSON.stringify({ ...linkState, result: undefined }))}`
    )

    renderWithQueryClient(<ProviderCard provider={providerLink} />)

    expect(await screen.findByText(/Current Delegations/)).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: /Manage/ })).toBeNull()
  })

  test("Renders the manage button only on the linked provider's card", async () => {
    window.history.replaceState(
      {},
      "",
      `/?state=${encodeURIComponent(JSON.stringify(linkState))}`
    )

    renderWithQueryClient(
      <>
        <ProviderCard provider={providerLink} />
        <ProviderCard
          provider={{
            ...providerLink,
            id: 111,
            rp_id: "other",
            resource_provider_name: "Other Resource Provider",
          }}
        />
      </>
    )

    // wait for the linked card's button, so the other card has had the same data to render
    await screen.findByRole("button", { name: /Manage/ })
    expect(screen.getAllByRole("button", { name: /Manage/ })).toHaveLength(1)
  })

  test("Renders no manage button when the state param isn't JSON", async () => {
    window.history.replaceState({}, "", "/?state=not-json")

    renderWithQueryClient(<ProviderCard provider={providerLink} />)

    expect(await screen.findByText(/Current Delegations/)).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: /Manage/ })).toBeNull()
  })
})

// a GET /clients entry
function client(fields: {
  id: string
  name: string
  rp_id: string | null
  uri?: string | null
  enabled?: boolean
}) {
  return {
    description: null,
    uri: null,
    enabled: true,
    created: "2026-11-01T00:00:00+00:00",
    updated: "2026-11-01T00:00:00+00:00",
    ...fields,
  }
}

function serveClients(result: ReturnType<typeof client>[]) {
  server.use(
    http.get("/clients", () => HttpResponse.json({ status: "200 OK", result }))
  )
}

describe("ProviderCard Select Client", () => {
  beforeEach(() => window.history.replaceState({}, "", "/"))
  afterEach(() => {
    delegations.clear()
    setPickedReturnUri(undefined)
  })

  test("lists the enabled clients registered for the card's provider", async () => {
    const user = userEvent.setup()
    serveClients([
      client({
        id: "linktest",
        name: "Link Test",
        rp_id: "tacc",
        uri: "http://localhost:8000",
      }),
      client({ id: "nouri", name: "No Uri Gateway", rp_id: "tacc" }),
      client({
        id: "elsewhere",
        name: "Other Provider Gateway",
        rp_id: "other",
      }),
      client({ id: "tms", name: "Tms Service", rp_id: null }),
      client({ id: "retired", name: "Retired", rp_id: "tacc", enabled: false }),
    ])
    renderWithQueryClient(<ProviderCard provider={providerLink} />)

    await user.click(screen.getByRole("button", { name: /Select Client/ }))

    expect(
      (await screen.findAllByRole("menuitem")).map((item) => item.textContent)
    ).toEqual(["Link Test (http://localhost:8000)", "No Uri Gateway"])
  })

  test("picking a client opens the delegation for it and this card's account", async () => {
    const user = userEvent.setup()
    let body: unknown
    server.use(
      http.post("/delegations", async ({ request }) => {
        body = await request.json()
        delegations.create({
          id: 104,
          client_id: "linktest",
          client_name: "Link Test",
          rp_account: providerLink.rp_account,
          expires_at: "2027-10-24T22:25:40.895247+00:00",
          created: "2026-12-15T00:00:00+00:00",
          updated: "2026-12-15T00:00:00+00:00",
          tms_identity: providerLink.tms_identity,
          rp_id: "tacc",
        })
        return HttpResponse.json({})
      })
    )
    renderWithQueryClient(<ProviderCard provider={providerLink} />)

    await user.click(screen.getByRole("button", { name: /Select Client/ }))
    await user.click(await screen.findByRole("menuitem", { name: /Link Test/ }))

    expect(await screen.findByText("Delegate Access")).toBeInTheDocument()
    expect(
      screen.getByText(/jarosenb@tacc at Link Test \(http:\/\/localhost:8000\)/)
    ).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: /Confirm Delegation/ }))

    expect(await screen.findByText("Delegation successful")).toBeInTheDocument()
    expect(body).toEqual({
      client_name: "Link Test",
      resource_provider_id: "tacc",
      resource_provider_account: "jarosenb@tacc",
    })
    // the way back is on the page, and only for a gateway that sent the user here
    expect(
      screen.queryByRole("button", { name: "Return to Science Gateway" })
    ).not.toBeInTheDocument()
    // a picked client leaves the url alone
    expect(window.location.search).toBe("")
  })

  test("a client without a uri is delegated without a return button", async () => {
    const user = userEvent.setup()
    serveClients([
      client({ id: "nouri", name: "No Uri Gateway", rp_id: "tacc" }),
    ])
    renderWithQueryClient(<ProviderCard provider={providerLink} />)

    await user.click(screen.getByRole("button", { name: /Select Client/ }))
    await user.click(
      await screen.findByRole("menuitem", { name: "No Uri Gateway" })
    )

    expect(await screen.findByText("Delegate Access")).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: /Confirm Delegation/ })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: "Return to Science Gateway" })
    ).not.toBeInTheDocument()
  })

  test("shows an existing delegation to the picked client instead of offering another", async () => {
    const user = userEvent.setup()
    delegations.create({
      id: 103,
      client_id: "linktest",
      client_name: "Link Test",
      rp_account: "jarosenb@tacc",
      expires_at: "2027-10-24T22:25:40.895247+00:00",
      created: "2026-09-24T22:25:40.918287+00:00",
      updated: "2026-09-24T22:25:40.918287+00:00",
      tms_identity: providerLink.tms_identity,
      rp_id: "tacc",
    })
    renderWithQueryClient(<ProviderCard provider={providerLink} />)

    await user.click(screen.getByRole("button", { name: /Select Client/ }))
    await user.click(await screen.findByRole("menuitem", { name: /Link Test/ }))

    expect(await screen.findByText("Delegate Access")).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: /Confirm Delegation/ })
    ).not.toBeInTheDocument()
  })

  test("closing the delegation dialog lets another client be picked", async () => {
    const user = userEvent.setup()
    renderWithQueryClient(<ProviderCard provider={providerLink} />)

    await user.click(screen.getByRole("button", { name: /Select Client/ }))
    await user.click(await screen.findByRole("menuitem", { name: /Link Test/ }))
    await user.click(
      await screen.findByRole("button", { name: "Close Dialog" })
    )

    expect(screen.queryByText("Delegate Access")).not.toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: /Select Client/ }))
    expect(
      await screen.findByRole("menuitem", { name: /Link Test/ })
    ).toBeInTheDocument()
  })

  test.each([
    [
      "no client is registered for the provider",
      () =>
        serveClients([
          client({ id: "elsewhere", name: "Elsewhere", rp_id: "other" }),
        ]),
      "No clients are registered for this provider",
    ],
    [
      "the clients can't be loaded",
      () =>
        server.use(
          http.get("/clients", () => HttpResponse.json({}, { status: 500 }))
        ),
      "The clients couldn't be loaded",
    ],
  ])("says why when %s", async (_, setup, message) => {
    const user = userEvent.setup()
    setup()
    renderWithQueryClient(<ProviderCard provider={providerLink} />)

    await user.click(screen.getByRole("button", { name: /Select Client/ }))

    const item = await screen.findByRole("menuitem", { name: message })
    expect(item).toHaveAttribute("aria-disabled", "true")
    expect(screen.getAllByRole("menuitem")).toHaveLength(1)
  })

  test("picking a client points the page's way back at its web address", async () => {
    const user = userEvent.setup()
    serveClients([
      client({
        id: "linktest",
        name: "Link Test",
        rp_id: "tacc",
        uri: "http://localhost:8000",
      }),
      client({ id: "nouri", name: "No Uri Gateway", rp_id: "tacc" }),
    ])
    function PickedUri() {
      return (
        <output data-testid="picked">{usePickedReturnUri() ?? "none"}</output>
      )
    }
    renderWithQueryClient(
      <>
        <ProviderCard provider={providerLink} />
        <PickedUri />
      </>
    )
    expect(screen.getByTestId("picked")).toHaveTextContent("none")

    await user.click(screen.getByRole("button", { name: /Select Client/ }))
    await user.click(await screen.findByRole("menuitem", { name: /Link Test/ }))
    expect(screen.getByTestId("picked")).toHaveTextContent(
      "http://localhost:8000"
    )

    // a later pick without a web address clears it
    await user.click(
      await screen.findByRole("button", { name: "Close Dialog" })
    )
    await user.click(screen.getByRole("button", { name: /Select Client/ }))
    await user.click(
      await screen.findByRole("menuitem", { name: "No Uri Gateway" })
    )
    expect(screen.getByTestId("picked")).toHaveTextContent("none")
  })
})
