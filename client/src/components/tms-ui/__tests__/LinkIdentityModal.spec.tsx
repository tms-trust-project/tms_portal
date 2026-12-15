import { fireEvent, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { http, HttpResponse } from "msw"
import { server } from "@/stubs/server"
import { initializeCollections } from "@/stubs/handlers"
import { LinkIdentityModal } from "../LinkIdentityModal"
import { renderWithQueryClient } from "./renderWithQueryClient"

const returnUri = "https://gateway.example/jobs/?mode=success"
const clientName = "Link Test"

function expectAuthorizationHref(
  button: HTMLElement,
  providerId: string,
  providerName: string
) {
  const href = button.getAttribute("href")
  expect(href).toBeTruthy()

  const url = new URL(href ?? "", window.location.origin)
  expect(url.pathname).toBe("/resources/providers/authorize")
  expect(url.searchParams.get("provider_id")).toBe(providerId)
  expect(url.searchParams.get("redirect_url")).toBe(window.location.origin)
  expect(JSON.parse(url.searchParams.get("state") ?? "null")).toMatchObject({
    result: "success",
    providerId,
    providerName,
    returnUri,
    clientName,
  })
}

function renderModal({
  clientReturnUri = returnUri,
  state,
}: {
  clientReturnUri?: string | null
  state?: { result: string }
} = {}) {
  const params = new URLSearchParams({ client_name: clientName })
  if (clientReturnUri) params.set("client_return_uri", clientReturnUri)
  if (state) params.set("state", JSON.stringify(state))
  window.history.replaceState({}, "", `/?${params}`)

  return renderWithQueryClient(<LinkIdentityModal />).queryClient
}

// the state a provider's Connect/Refresh link carries through the provider's login
function linkState(button: HTMLElement) {
  const url = new URL(button.getAttribute("href") ?? "", window.location.origin)
  expect(url.pathname).toBe("/resources/providers/authorize")
  return JSON.parse(url.searchParams.get("state") ?? "null")
}

// a GET /clients entry
function client(fields: {
  id: string
  name: string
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

describe("link identity modal", () => {
  beforeEach(() => initializeCollections())
  afterEach(() => window.history.replaceState({}, "", "/"))

  test("renders list of linked identities", async () => {
    renderModal()

    expect(
      await screen.findByText(/TACC Resource Provider/i)
    ).toBeInTheDocument()

    expect(
      screen.getByRole("button", { name: "Return to Science Gateway" })
    ).toHaveAttribute("href", returnUri)

    expectAuthorizationHref(
      screen.getByRole("button", { name: /refresh/i }),
      "tacc",
      "TACC Resource Provider"
    )

    expect(screen.getByText(/Add Provider/i)).toBeInTheDocument()
  })

  test("unlink and re-link", async () => {
    renderModal()
    const unlinkButton = await screen.findByRole("button", {
      name: /Disconnect/,
    })
    fireEvent.click(unlinkButton)

    const connectButton = await screen.findByRole("button", { name: /Connect/ })
    expectAuthorizationHref(connectButton, "tacc", "TACC Resource Provider")

    expect(screen.queryByText(/Disconnect/)).not.toBeInTheDocument()
  })

  test("stays closed after a successful callback until Add Provider is clicked", async () => {
    renderModal({ state: { result: "success" } })

    const addProvider = screen.getByRole("button", { name: /Add Provider/i })
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()

    fireEvent.click(addProvider)
    expect(await screen.findByRole("dialog")).toBeInTheDocument()
  })

  test("offers Add Provider without a client, but doesn't open on its own", async () => {
    const queryClient = renderModal({ clientReturnUri: null })
    await waitFor(() =>
      expect(queryClient.getQueryData(["providerLinks"])).toBeDefined()
    )

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: /Add Provider/i }))
    expect(await screen.findByRole("dialog")).toBeInTheDocument()
  })

  test("a user who came straight to the portal can link without a client", async () => {
    const user = userEvent.setup()
    window.history.replaceState({}, "", "/")
    renderWithQueryClient(<LinkIdentityModal />)

    await user.click(screen.getByRole("button", { name: /Add Provider/i }))
    await user.click(
      await screen.findByRole("menuitem", { name: "Link without a client" })
    )
    const refresh = await screen.findByRole("button", { name: /refresh/i })
    const state = linkState(refresh)
    expect(state).toMatchObject({ result: "success", providerId: "tacc" })
    expect(state.clientName).toBeUndefined()
    expect(state.returnUri).toBeUndefined()
    expect(screen.queryByText(/For client/)).not.toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: "Return to Science Gateway" })
    ).not.toBeInTheDocument()
  })

  test("Add Provider lists the enabled clients but the portal's own, for a direct login", async () => {
    const user = userEvent.setup()
    server.use(
      http.get("/clients", () =>
        HttpResponse.json({
          status: "200 OK",
          result: [
            client({
              id: "linktest",
              name: "Link Test",
              uri: "http://localhost:8000",
            }),
            client({ id: "nouri", name: "No Uri Gateway", uri: null }),
            client({ id: "tms", name: "Tms Service", uri: null }),
            client({ id: "retired", name: "Retired", enabled: false }),
          ],
        })
      )
    )
    window.history.replaceState({}, "", "/")
    renderWithQueryClient(<LinkIdentityModal />)

    // no dialog on its own
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: /Add Provider/i }))

    expect(
      (await screen.findAllByRole("menuitem")).map((item) => item.textContent)
    ).toEqual([
      "Link Test (http://localhost:8000)",
      "No Uri Gateway",
      "Link without a client",
    ])
  })

  test("picking a client opens the dialog for it and carries it through the link", async () => {
    const user = userEvent.setup()
    window.history.replaceState({}, "", "/")
    renderWithQueryClient(<LinkIdentityModal />)

    await user.click(screen.getByRole("button", { name: /Add Provider/i }))
    await user.click(await screen.findByRole("menuitem", { name: /Link Test/ }))

    expect(await screen.findByRole("dialog")).toBeInTheDocument()
    expect(screen.getByText("For client Link Test")).toBeInTheDocument()
    const state = linkState(
      await screen.findByRole("button", { name: /refresh/i })
    )
    expect(state).toMatchObject({
      result: "success",
      providerId: "tacc",
      clientName: "Link Test",
      returnUri: "http://localhost:8000",
    })
    // the user didn't come from the gateway, so the link dialog offers no way back to it
    expect(
      screen.queryByRole("button", { name: "Return to Science Gateway" })
    ).not.toBeInTheDocument()
  })

  test("a picked client without a uri goes through the link without a return uri", async () => {
    const user = userEvent.setup()
    server.use(
      http.get("/clients", () =>
        HttpResponse.json({
          status: "200 OK",
          result: [client({ id: "nouri", name: "No Uri Gateway", uri: null })],
        })
      )
    )
    window.history.replaceState({}, "", "/")
    renderWithQueryClient(<LinkIdentityModal />)

    await user.click(screen.getByRole("button", { name: /Add Provider/i }))
    await user.click(
      await screen.findByRole("menuitem", { name: "No Uri Gateway" })
    )

    const state = linkState(
      await screen.findByRole("button", { name: /refresh/i })
    )
    expect(state.clientName).toBe("No Uri Gateway")
    expect(state.returnUri).toBeUndefined()
  })

  test.each([
    [
      "no clients are registered",
      HttpResponse.json({ status: "200 OK", result: [] }),
      "No clients are registered",
    ],
    [
      "the clients can't be loaded",
      HttpResponse.json({}, { status: 500 }),
      "The clients couldn't be loaded",
    ],
  ])(
    "still offers linking without a client when %s",
    async (_, response, message) => {
      const user = userEvent.setup()
      server.use(http.get("/clients", () => response))
      window.history.replaceState({}, "", "/")
      renderWithQueryClient(<LinkIdentityModal />)

      await user.click(screen.getByRole("button", { name: /Add Provider/i }))

      expect(await screen.findByText(message)).toBeInTheDocument()
      await user.click(
        screen.getByRole("menuitem", { name: "Link without a client" })
      )
      expect(await screen.findByRole("dialog")).toBeInTheDocument()
    }
  )

  test("ignores a state that isn't JSON", async () => {
    window.history.replaceState({}, "", "/?state=opaque-client-state")
    renderWithQueryClient(<LinkIdentityModal />)

    expect(
      screen.getByRole("button", { name: /Add Provider/i })
    ).toBeInTheDocument()
  })

  test("ignores a return uri that isn't an http(s) url", async () => {
    const queryClient = renderModal({ clientReturnUri: "javascript:alert(1)" })
    await waitFor(() =>
      expect(queryClient.getQueryData(["providerLinks"])).toBeDefined()
    )

    // no gateway to return to: the modal doesn't open itself or offer a return link
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: "Return to Science Gateway" })
    ).not.toBeInTheDocument()
    expect(document.querySelector('a[href^="javascript:"]')).toBeNull()
  })

  test("shows no return button for a client the gateway didn't pass a return uri for", async () => {
    // a gateway that sends only its client_name
    renderModal({ clientReturnUri: null })

    fireEvent.click(
      await screen.findByRole("button", { name: /Add Provider/i })
    )
    expect(await screen.findByRole("dialog")).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: "Return to Science Gateway" })
    ).not.toBeInTheDocument()
  })
})
