import { fireEvent, screen, waitFor } from "@testing-library/react"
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

  test("a user who came straight to the portal can link a provider", async () => {
    window.history.replaceState({}, "", "/")
    renderWithQueryClient(<LinkIdentityModal />)

    fireEvent.click(screen.getByRole("button", { name: /Add Provider/i }))
    const refresh = await screen.findByRole("button", { name: /refresh/i })
    const url = new URL(
      refresh.getAttribute("href") ?? "",
      window.location.origin
    )
    expect(url.pathname).toBe("/resources/providers/authorize")
    expect(url.searchParams.get("provider_id")).toBe("tacc")
    const state = JSON.parse(url.searchParams.get("state") ?? "null")
    expect(state).toMatchObject({ result: "success", providerId: "tacc" })
    expect(state.clientName).toBeUndefined()
    expect(state.returnUri).toBeUndefined()
    expect(
      screen.queryByRole("button", { name: "Return to Science Gateway" })
    ).not.toBeInTheDocument()
  })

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
    // what the client picker sends: the client only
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
