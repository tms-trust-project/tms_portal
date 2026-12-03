import { screen, waitFor } from "@testing-library/react"
import { http, HttpResponse } from "msw"
import { server } from "@/stubs/server"
import { ClientSelect } from "../ClientSelect"
import userEvent from "@testing-library/user-event"

import { renderWithQueryClient } from "./renderWithQueryClient"

describe("ClientSelect", () => {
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

  test("renders message when client_name is present in client_name param", () => {
    window.history.replaceState({}, "", `/?client_name=Link%20Test))}`)
    renderWithQueryClient(<ClientSelect />)
    expect(screen.getByText(/Link Test/i)).toBeInTheDocument()
  })

  test("renders message when client_name is present in state param", () => {
    window.history.replaceState(
      {},
      "",
      `/?state=${encodeURIComponent(JSON.stringify({ clientName: "Link Test" }))}`
    )
    renderWithQueryClient(<ClientSelect />)
    expect(screen.getByText(/Link Test/i)).toBeInTheDocument()
  })
})
