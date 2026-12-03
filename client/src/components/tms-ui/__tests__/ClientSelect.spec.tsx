import { screen, waitFor } from "@testing-library/react"
import { http, HttpResponse } from "msw"
import { server } from "@/stubs/server"
import { ClientSelect } from "../ClientSelect"
import userEvent from "@testing-library/user-event"

import { renderWithQueryClient } from "./renderWithQueryClient"

const visit = (url: string) => window.history.replaceState({}, "", url)

describe("ClientSelect", () => {
  // every test starts from a url without client params, whatever order they run in
  beforeEach(() => visit("/"))
  afterEach(() => visit("/"))

  test("renders dropdown", async () => {
    const user = userEvent.setup()
    renderWithQueryClient(<ClientSelect />)
    expect(
      await screen.findByRole("button", { name: /Select Client/ })
    ).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: /Select Client/ }))
    expect(
      await screen.findByRole("menuitem", { name: /Link Test/ })
    ).toHaveAttribute(
      "href",
      "/?client_return_uri=http%3A%2F%2Flocalhost%3A8000&client_name=Link%20Test"
    )
  })

  test("lists only enabled clients with a uri", async () => {
    const user = userEvent.setup()
    renderWithQueryClient(<ClientSelect />)
    await user.click(
      await screen.findByRole("button", { name: /Select Client/ })
    )
    expect(
      await screen.findByRole("menuitem", { name: /Link Test/ })
    ).toBeInTheDocument()
    // no uri in the server's clients configuration
    expect(
      screen.queryByRole("menuitem", { name: /Tms Service/ })
    ).not.toBeInTheDocument()
    // disabled
    expect(
      screen.queryByRole("menuitem", { name: /Retired Gateway/ })
    ).not.toBeInTheDocument()
  })

  test("hides the dropdown when no client can be picked", async () => {
    const calls = { requests: 0 }
    server.use(
      http.get("/clients", () => {
        calls.requests++
        return HttpResponse.json({
          status: "200 OK",
          result: [
            {
              id: "tms",
              name: "Tms Service",
              description: null,
              uri: null,
              enabled: true,
              created: "2026-11-01T00:00:00+00:00",
              updated: "2026-11-01T00:00:00+00:00",
            },
          ],
        })
      })
    )
    renderWithQueryClient(<ClientSelect />)
    await waitFor(() => expect(calls.requests).toBe(1))
    // let the listing render before checking that it offers nothing
    await new Promise((resolve) => setTimeout(resolve, 50))
    expect(
      screen.queryByRole("button", { name: /Select Client/ })
    ).not.toBeInTheDocument()
  })

  test("renders message when no client_name is present", () => {
    renderWithQueryClient(<ClientSelect />)
    expect(screen.getByText(/no client gateway/i)).toBeInTheDocument()
  })

  test("names a listed client from the client_name param", async () => {
    visit("/?client_name=Link%20Test")
    renderWithQueryClient(<ClientSelect />)
    expect(
      await screen.findByText("You are currently using client Link Test.")
    ).toBeInTheDocument()
  })

  test("names a listed client from the state param", async () => {
    visit(
      `/?state=${encodeURIComponent(JSON.stringify({ clientName: "Link Test" }))}`
    )
    renderWithQueryClient(<ClientSelect />)
    expect(
      await screen.findByText("You are currently using client Link Test.")
    ).toBeInTheDocument()
  })

  test("names an enabled client the picker can't offer (no uri)", async () => {
    visit("/?client_name=Tms%20Service")
    renderWithQueryClient(<ClientSelect />)
    expect(
      await screen.findByText("You are currently using client Tms Service.")
    ).toBeInTheDocument()
  })

  test.each([
    ["a name the server doesn't list", "Totally Real Bank"],
    ["a disabled client", "Retired Gateway"],
  ])("doesn't repeat %s from the link", async (_, name) => {
    visit(`/?client_name=${encodeURIComponent(name)}`)
    renderWithQueryClient(<ClientSelect />)
    expect(
      await screen.findByText(/client gateway in this link isn't recognized/)
    ).toBeInTheDocument()
    expect(screen.queryByText(new RegExp(name))).not.toBeInTheDocument()
  })

  test("says nothing about the client until the listing loads", () => {
    visit("/?client_name=Link%20Test")
    renderWithQueryClient(<ClientSelect />)
    expect(screen.queryByText(/Link Test/)).not.toBeInTheDocument()
    expect(screen.queryByText(/isn't recognized/)).not.toBeInTheDocument()
  })

  test("says when the listing can't be loaded", async () => {
    server.use(
      http.get("/clients", () =>
        HttpResponse.json({ message: "boom" }, { status: 500 })
      )
    )
    visit("/?client_name=Link%20Test")
    renderWithQueryClient(<ClientSelect />)
    expect(
      await screen.findByText(/client gateways couldn't be loaded/)
    ).toBeInTheDocument()
    expect(screen.queryByText(/Link Test/)).not.toBeInTheDocument()
  })
})
