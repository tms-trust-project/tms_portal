import { screen } from "@testing-library/react"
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
