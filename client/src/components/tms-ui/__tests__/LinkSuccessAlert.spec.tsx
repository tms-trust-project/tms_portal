import { fireEvent, screen, waitFor } from "@testing-library/react"
import { HttpResponse, http } from "msw"
import { delegations } from "@/stubs/collections"
import { server } from "@/stubs/server"
import { LinkSuccessAlert } from "../LinkSuccessAlert"
import { renderWithQueryClient } from "./renderWithQueryClient"

const returnUri = "https://gateway.example/jobs/?mode=success"
const linkState = {
  result: "success",
  returnUri,
  clientName: "Link Test",
  providerName: "TACC",
  providerId: "tacc",
}

const testDelegation = {
  id: 103,
  client_id: "cae18f23-f67c-49e2-926c-695f496c9c58",
  client_name: "Link Test",
  rp_account: "jarosenb@tacc",
  expires_at: "2026-10-24T22:25:40.895247+00:00",
  created: "2026-09-24T22:25:40.918287+00:00",
  updated: "2026-09-24T22:25:40.918287+00:00",
  tms_identity: "dbddf86d-a94e-4dc8-aa3e-19fe8a58fa7f@globus",
  rp_id: "tacc",
}

function renderAlert(state: Partial<typeof linkState> | null = linkState) {
  window.history.replaceState(
    {},
    "",
    state ? `/?state=${encodeURIComponent(JSON.stringify(state))}` : "/"
  )
  return renderWithQueryClient(<LinkSuccessAlert />).queryClient
}

afterEach(() => {
  delegations.clear()
  window.history.replaceState({}, "", "/")
})

describe("LinkSuccessAlert", () => {
  test("renders nothing without callback state", async () => {
    const queryClient = renderAlert(null)
    await waitFor(() =>
      expect(queryClient.getQueryData(["providerLinks"])).toBeDefined()
    )

    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
  })

  test("shows the linked account and return destination", async () => {
    renderAlert()

    expect(
      await screen.findByText("Authentication Successful")
    ).toBeInTheDocument()
    expect(screen.getByText(/jarosenb@tacc/)).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: /Confirm Delegation/i })
    ).toBeInTheDocument()
    // the way back is on the page, not in the dialog
    expect(
      screen.queryByRole("button", { name: "Open Linked Client Gateway" })
    ).not.toBeInTheDocument()
  })

  test("uses a generic provider label when no name is supplied", async () => {
    renderAlert({ ...linkState, providerName: undefined })

    expect(await screen.findByText(/this provider/)).toBeInTheDocument()
  })

  test("shows an existing delegation without offering to create another", async () => {
    delegations.create(testDelegation)
    renderAlert()

    expect(
      await screen.findByText("Authentication Successful")
    ).toBeInTheDocument()
    expect(await screen.findByText("Link Test")).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: /Confirm Delegation/i })
    ).not.toBeInTheDocument()
    // the dialog only confirms: revoking is on the provider's card
    expect(
      screen.queryByRole("button", { name: /Revoke/i })
    ).not.toBeInTheDocument()
  })

  test("submits the selected provider account and shows success", async () => {
    renderAlert()
    fireEvent.click(
      await screen.findByRole("button", { name: /Confirm Delegation/i })
    )

    expect(await screen.findByText("Delegation successful")).toBeInTheDocument()

    expect(
      screen.queryByRole("button", { name: /Confirm Delegation/i })
    ).not.toBeInTheDocument()
    // the new delegation's card is shown without Revoke
    expect(await screen.findByText("Link Test")).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: /Revoke/i })
    ).not.toBeInTheDocument()
  })

  test("drops the link state from the url once delegated, keeping the gateway", async () => {
    renderAlert()
    fireEvent.click(
      await screen.findByRole("button", { name: /Confirm Delegation/i })
    )
    expect(await screen.findByText("Delegation successful")).toBeInTheDocument()

    const search = new URLSearchParams(window.location.search)
    expect(search.has("state")).toBe(false)
    expect(search.get("client_return_uri")).toBe(returnUri)
    expect(search.get("client_name")).toBe("Link Test")
    // the open dialog still shows the link and the new delegation, without the way back
    // (that's on the provider's card)
    expect(screen.getByText(/jarosenb@tacc/)).toBeInTheDocument()
    expect(await screen.findByText("Link Test")).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: "Open Linked Client Gateway" })
    ).not.toBeInTheDocument()
  })

  test("keeps the link state in the url until the delegation succeeds", async () => {
    server.use(
      http.post("/delegations", () => HttpResponse.json({}, { status: 500 }))
    )
    renderAlert()
    fireEvent.click(
      await screen.findByRole("button", { name: /Confirm Delegation/i })
    )
    expect(await screen.findByText("Delegation Error")).toBeInTheDocument()

    expect(new URLSearchParams(window.location.search).has("state")).toBe(true)
  })

  test("shows an error and retry action when delegation fails", async () => {
    server.use(
      http.post("/delegations", () => HttpResponse.json({}, { status: 500 }))
    )
    renderAlert()

    fireEvent.click(
      await screen.findByRole("button", { name: /Confirm Delegation/i })
    )

    expect(await screen.findByText("Delegation Error")).toBeInTheDocument()
    server.resetHandlers()
    const retryButton = screen.getByRole("button", { name: /Try again/i })

    fireEvent.click(retryButton)
    expect(await screen.findByText("Delegation successful")).toBeInTheDocument()
    expect(screen.queryByText("Delegation Error")).not.toBeInTheDocument()
  })

  test("uses the most recently linked account for the provider", async () => {
    server.use(
      http.get("/resources/providers/links", () =>
        HttpResponse.json({
          status: "200 OK",
          result: [
            {
              id: 110,
              tms_identity: "dbddf86d-a94e-4dc8-aa3e-19fe8a58fa7f@globus",
              rp_account: "jarosenb_new@tacc",
              rp_id: "tacc",
              resource_provider_name: "TACC Resource Provider",
              last_login: "2026-09-18T16:41:52.290532+00:00",
              enabled: true,
            },
            {
              id: 111,
              tms_identity: "dbddf86d-a94e-4dc8-aa3e-19fe8a58fa7f@globus",
              rp_account: "jarosenb_old@tacc",
              rp_id: "tacc",
              resource_provider_name: "TACC Resource Provider",
              last_login: "2025-09-18T16:41:52.290532+00:00",
              enabled: true,
            },
          ],
        })
      )
    )
    renderAlert()
    expect(
      await screen.findByText("Authentication Successful")
    ).toBeInTheDocument()
    expect(screen.getByText(/jarosenb_new@tacc/)).toBeInTheDocument()
    expect(screen.queryByText(/jarosenb_old@tacc/)).not.toBeInTheDocument()
  })

  test("offers the delegation without a return button when the client passed no return uri", async () => {
    renderAlert({ ...linkState, returnUri: undefined })

    expect(
      await screen.findByText("Authentication Successful")
    ).toBeInTheDocument()
    expect(screen.getByText(/jarosenb@tacc at Link Test\./)).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: /Confirm Delegation/i })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: "Open Linked Client Gateway" })
    ).not.toBeInTheDocument()
  })

  test("keeps no return uri in the url after delegating without one", async () => {
    renderAlert({ ...linkState, returnUri: undefined })
    fireEvent.click(
      await screen.findByRole("button", { name: /Confirm Delegation/i })
    )
    expect(await screen.findByText("Delegation successful")).toBeInTheDocument()

    const search = new URLSearchParams(window.location.search)
    expect(search.has("state")).toBe(false)
    expect(search.has("client_return_uri")).toBe(false)
    expect(search.get("client_name")).toBe("Link Test")
  })

  test.each(["not a url", "javascript:alert(1)"])(
    "drops a bad return uri, rather than crashing the page or linking to it: %s",
    async (badUri) => {
      window.history.replaceState(
        {},
        "",
        `/?state=${encodeURIComponent(JSON.stringify({ ...linkState, returnUri: badUri }))}`
      )
      // a render error would unmount the sibling too, so it shows the page survived
      renderWithQueryClient(
        <>
          <p>rest of the page</p>
          <LinkSuccessAlert />
        </>
      )

      expect(
        await screen.findByText("Authentication Successful")
      ).toBeInTheDocument()
      expect(screen.getByText("rest of the page")).toBeInTheDocument()
      expect(
        screen.queryByRole("button", { name: "Open Linked Client Gateway" })
      ).not.toBeInTheDocument()
      expect(document.querySelector(`a[href="${badUri}"]`)).toBeNull()
    }
  )
})
