import { vi } from "vitest"
import { screen, fireEvent } from "@testing-library/react"
import { http, HttpResponse } from "msw"
import { server } from "@/stubs/server"
import { DelegationCard, DelegationsListing } from "../DelegationsListing"
import { delegations } from "@/stubs/collections"
import { renderWithQueryClient } from "./renderWithQueryClient"

afterEach(() => delegations.clear())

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

describe("DelegationsCard", () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })
  test("renders expired card", () => {
    const futureDate = new Date("2027-10-24T22:25:40.895247+00:00")
    vi.setSystemTime(futureDate)
    renderWithQueryClient(<DelegationCard delegation={testDelegation} />)
    expect(screen.getByText(/expired/i)).toBeInTheDocument()
    expect(screen.queryByText(/active/i)).not.toBeInTheDocument()
  })

  test("renders active card", () => {
    const futureDate = new Date("2025-10-24T22:25:40.895247+00:00")
    vi.setSystemTime(futureDate)
    renderWithQueryClient(<DelegationCard delegation={testDelegation} />)
    expect(screen.getByText(/active/i)).toBeInTheDocument()
    expect(screen.queryByText(/expired/i)).not.toBeInTheDocument()
  })

  test("renders on invalid expiry", () => {
    renderWithQueryClient(
      <DelegationCard
        delegation={{ ...testDelegation, expires_at: "invalid" }}
      />
    )
    expect(screen.getByText(/unknown/i)).toBeInTheDocument()
  })
})

describe("DelegationCard revocable", () => {
  test("offers Revoke by default", () => {
    renderWithQueryClient(<DelegationCard delegation={testDelegation} />)
    expect(screen.getByRole("button", { name: /revoke/i })).toBeInTheDocument()
  })

  test("leaves out Revoke when not revocable", () => {
    renderWithQueryClient(
      <DelegationCard delegation={testDelegation} revocable={false} />
    )
    expect(screen.getByText("Link Test")).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: /revoke/i })).toBeNull()
  })
})

describe("DelegationCard Open Linked Gateway", () => {
  afterEach(() => window.history.replaceState({}, "", "/"))

  // the /clients entry for testDelegation's client
  const serveClient = (uri: string | null) =>
    server.use(
      http.get("/clients", () =>
        HttpResponse.json({
          status: "200 OK",
          result: [
            {
              id: testDelegation.client_id,
              name: "Link Test",
              description: null,
              uri,
              rp_id: "tacc",
              enabled: true,
              created: "2026-11-01T00:00:00+00:00",
              updated: "2026-11-01T00:00:00+00:00",
            },
          ],
        })
      )
    )
  const back = () =>
    screen.findByRole("button", { name: "Open Linked Gateway" })

  test("leads to the client's configured address, left of Revoke", async () => {
    serveClient("http://localhost:8000")
    renderWithQueryClient(<DelegationCard delegation={testDelegation} />)

    const button = await back()
    expect(button).toHaveAttribute("href", "http://localhost:8000")
    expect(button.nextElementSibling).toBe(
      screen.getByRole("button", { name: /revoke/i })
    )
  })

  test("leads to the gateway's own return uri for the gateway's client", async () => {
    serveClient("http://localhost:8000")
    const returnUri = "https://gateway.example/jobs/"
    window.history.replaceState(
      {},
      "",
      `/?client_return_uri=${encodeURIComponent(returnUri)}&client_name=Link%20Test`
    )
    renderWithQueryClient(<DelegationCard delegation={testDelegation} />)

    expect(await back()).toHaveAttribute("href", returnUri)
  })

  test("ignores the gateway's return uri for another client's delegation", async () => {
    serveClient("http://localhost:8000")
    window.history.replaceState(
      {},
      "",
      "/?client_return_uri=https%3A%2F%2Fother.example%2F&client_name=Other"
    )
    renderWithQueryClient(<DelegationCard delegation={testDelegation} />)

    expect(await back()).toHaveAttribute("href", "http://localhost:8000")
  })

  test("is a green button reading Open Linked Gateway, with no icon", async () => {
    serveClient("http://localhost:8000")
    renderWithQueryClient(<DelegationCard delegation={testDelegation} />)

    const button = await back()
    expect(button).toHaveTextContent(/^Open Linked Gateway$/)
    expect(button.querySelector("svg")).toBeNull()
    expect(button).toHaveClass("bg-green-600")
    expect(button).not.toHaveClass("bg-primary")
  })

  test("says the client has no URI in its place, left of Revoke", async () => {
    serveClient(null)
    renderWithQueryClient(<DelegationCard delegation={testDelegation} />)

    const note = await screen.findByText("Client has no specified URI.")
    expect(note).toHaveClass("italic")
    expect(note.nextElementSibling).toBe(
      screen.getByRole("button", { name: /revoke/i })
    )
  })

  test("says nothing about the URI while the clients load or if they fail", async () => {
    server.use(
      http.get("/clients", () => HttpResponse.json({}, { status: 500 }))
    )
    renderWithQueryClient(<DelegationCard delegation={testDelegation} />)

    await new Promise((resolve) => setTimeout(resolve, 100))
    expect(screen.queryByText("Client has no specified URI.")).toBeNull()
    expect(
      screen.queryByRole("button", { name: "Open Linked Gateway" })
    ).toBeNull()
  })

  test.each([
    ["has no address", null],
    ["has an address that isn't http(s)", "javascript:alert(1)"],
  ])("isn't shown when the client %s", async (_, uri) => {
    let asked = false
    server.use(
      http.get("/clients", () => {
        asked = true
        return HttpResponse.json({
          status: "200 OK",
          result: [
            {
              id: testDelegation.client_id,
              name: "Link Test",
              description: null,
              uri,
              rp_id: "tacc",
              enabled: true,
              created: "2026-11-01T00:00:00+00:00",
              updated: "2026-11-01T00:00:00+00:00",
            },
          ],
        })
      })
    )
    renderWithQueryClient(<DelegationCard delegation={testDelegation} />)

    await vi.waitFor(() => expect(asked).toBe(true))
    await new Promise((resolve) => setTimeout(resolve, 50))
    expect(
      screen.queryByRole("button", { name: "Open Linked Gateway" })
    ).not.toBeInTheDocument()
    expect(document.querySelector('a[href^="javascript:"]')).toBeNull()
  })

  test("isn't shown when not returnable, as in the delegation dialog", async () => {
    let asked = false
    server.use(
      http.get("/clients", () => {
        asked = true
        return HttpResponse.json({
          status: "200 OK",
          result: [
            {
              id: testDelegation.client_id,
              name: "Link Test",
              description: null,
              uri: "http://localhost:8000",
              rp_id: "tacc",
              enabled: true,
              created: "2026-11-01T00:00:00+00:00",
              updated: "2026-11-01T00:00:00+00:00",
            },
          ],
        })
      })
    )
    renderWithQueryClient(
      <DelegationCard
        delegation={testDelegation}
        revocable={false}
        returnable={false}
      />
    )

    await vi.waitFor(() => expect(asked).toBe(true))
    await new Promise((resolve) => setTimeout(resolve, 50))
    expect(
      screen.queryByRole("button", { name: "Open Linked Gateway" })
    ).not.toBeInTheDocument()
    expect(screen.getByText("Link Test")).toBeInTheDocument()
    expect(screen.queryByText("Client has no specified URI.")).toBeNull()
  })

  test("is shown without Revoke when not revocable", async () => {
    serveClient("http://localhost:8000")
    renderWithQueryClient(
      <DelegationCard delegation={testDelegation} revocable={false} />
    )

    expect(await back()).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: /revoke/i })).toBeNull()
  })
})

describe("delegations listing", () => {
  test("renders an empty list", async () => {
    renderWithQueryClient(<DelegationsListing />)
    expect(
      await screen.findByText(/No current delegations/i)
    ).toBeInTheDocument()
  })

  test("renders a delegation card", async () => {
    delegations.create(testDelegation)
    renderWithQueryClient(<DelegationsListing />)
    expect(await screen.findByText(/Link Test/i)).toBeInTheDocument()
  })

  test("revoking a delegation", async () => {
    delegations.create(testDelegation)
    renderWithQueryClient(<DelegationsListing />)
    const button = await screen.findByRole("button", { name: /revoke/i })
    fireEvent.click(button)
    expect(
      await screen.findByText(/No current delegations/i)
    ).toBeInTheDocument()
  })

  test("lists only the delegations of the card's provider and account", async () => {
    delegations.create(testDelegation)
    delegations.create({
      ...testDelegation,
      id: 104,
      client_name: "Other Provider Gateway",
      rp_id: "other",
      rp_account: "jarosenb@other",
    })
    delegations.create({
      ...testDelegation,
      id: 105,
      client_name: "Other Account Gateway",
      rp_account: "someone_else@tacc",
    })
    renderWithQueryClient(
      <DelegationsListing providerId="tacc" rpAccount="jarosenb@tacc" />
    )

    expect(await screen.findByText("Link Test")).toBeInTheDocument()
    expect(screen.queryByText("Other Provider Gateway")).not.toBeInTheDocument()
    expect(screen.queryByText("Other Account Gateway")).not.toBeInTheDocument()
  })

  test("says there are none when only other providers have delegations", async () => {
    delegations.create({ ...testDelegation, rp_id: "other" })
    renderWithQueryClient(
      <DelegationsListing providerId="tacc" rpAccount="jarosenb@tacc" />
    )

    expect(
      await screen.findByText(/No current delegations/i)
    ).toBeInTheDocument()
  })

  test("shows the error and keeps the card when the revoke didn't happen", async () => {
    delegations.create(testDelegation)
    server.use(
      http.delete("/delegations/:clientName/:id", () =>
        HttpResponse.json({}, { status: 500, statusText: "Server Error" })
      )
    )
    renderWithQueryClient(
      <DelegationsListing providerId="tacc" rpAccount="jarosenb@tacc" />
    )

    fireEvent.click(await screen.findByRole("button", { name: /revoke/i }))

    expect(await screen.findByText("Revoke failed")).toBeInTheDocument()
    expect(screen.getByText(/the server answered 500/)).toBeInTheDocument()
    // still on record after the refresh, so the card stays
    expect(screen.getByText("Link Test")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /revoke/i })).toBeEnabled()
  })

  test("reports the error and drops the card when the server revoked it but failed to answer", async () => {
    delegations.create(testDelegation)
    server.use(
      http.delete("/delegations/:clientName/:id", ({ params }) => {
        // the delete happens, then the connection drops (as when the server panics)
        delegations.delete((q) => q.where({ id: Number(params.id) }))
        return HttpResponse.error()
      })
    )
    renderWithQueryClient(
      <DelegationsListing providerId="tacc" rpAccount="jarosenb@tacc" />
    )

    fireEvent.click(await screen.findByRole("button", { name: /revoke/i }))

    expect(
      await screen.findByText("Revoke reported an error")
    ).toBeInTheDocument()
    expect(screen.getByText(/the server didn't answer/)).toBeInTheDocument()
    expect(screen.getByText(/no longer on record/)).toBeInTheDocument()
    // the list matches the server: the card is gone
    expect(
      await screen.findByText(/No current delegations/i)
    ).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: /revoke/i })).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }))
    expect(screen.queryByText("Revoke reported an error")).toBeNull()
  })

  test("doesn't report another provider's failed revoke", async () => {
    delegations.create(testDelegation)
    server.use(
      http.delete("/delegations/:clientName/:id", ({ params }) => {
        delegations.delete((q) => q.where({ id: Number(params.id) }))
        return HttpResponse.error()
      })
    )
    renderWithQueryClient(
      <>
        <DelegationsListing providerId="tacc" rpAccount="jarosenb@tacc" />
        <DelegationsListing providerId="other" rpAccount="jarosenb@other" />
      </>
    )

    fireEvent.click(await screen.findByRole("button", { name: /revoke/i }))

    expect(await screen.findAllByText("Revoke reported an error")).toHaveLength(
      1
    )
  })

  test("disables Revoke while the request is in flight", async () => {
    delegations.create(testDelegation)
    let finish: () => void = () => {}
    server.use(
      http.delete(
        "/delegations/:clientName/:id",
        () =>
          new Promise((resolve) => {
            finish = () => resolve(HttpResponse.json({}))
          })
      )
    )
    renderWithQueryClient(
      <DelegationsListing providerId="tacc" rpAccount="jarosenb@tacc" />
    )

    const button = await screen.findByRole("button", { name: /revoke/i })
    fireEvent.click(button)
    await vi.waitFor(() => expect(button).toBeDisabled())
    finish()
  })
})
