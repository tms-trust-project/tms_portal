import { fireEvent, screen } from "@testing-library/react"
import { initializeCollections } from "@/stubs/handlers"
import { LinkedNotice } from "../LinkedNotice"
import { renderWithQueryClient } from "./renderWithQueryClient"

function visit(state?: object) {
  const search = state
    ? `?state=${encodeURIComponent(JSON.stringify(state))}`
    : ""
  window.history.replaceState({}, "", `/${search}`)
}

describe("linked notice", () => {
  beforeEach(() => initializeCollections())
  afterEach(() => window.history.replaceState({}, "", "/"))

  test("confirms a link started from the portal and cleans up the url", async () => {
    visit({
      result: "success",
      providerId: "tacc",
      providerName: "TACC Resource Provider",
    })
    renderWithQueryClient(<LinkedNotice />)

    expect(
      await screen.findByText("TACC Resource Provider linked")
    ).toBeInTheDocument()
    expect(screen.getByText("jarosenb@tacc")).toBeInTheDocument()
    expect(window.location.search).toBe("")

    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }))
    expect(
      screen.queryByText("TACC Resource Provider linked")
    ).not.toBeInTheDocument()
  })

  test("leaves a client app's link to the delegation dialog", async () => {
    visit({ result: "success", providerId: "tacc", clientName: "Link Test" })
    renderWithQueryClient(<LinkedNotice />)

    await new Promise((resolve) => setTimeout(resolve, 50))
    expect(screen.queryByText(/linked$/)).not.toBeInTheDocument()
    expect(window.location.search).not.toBe("")
  })

  test("shows nothing without a link state", async () => {
    visit()
    renderWithQueryClient(<LinkedNotice />)
    await new Promise((resolve) => setTimeout(resolve, 50))
    expect(screen.queryByText(/linked$/)).not.toBeInTheDocument()
  })
})
