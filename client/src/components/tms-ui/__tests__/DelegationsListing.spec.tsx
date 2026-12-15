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
