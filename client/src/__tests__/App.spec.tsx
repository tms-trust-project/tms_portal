import { fireEvent, screen, waitFor, within } from "@testing-library/react"
import Cookies from "js-cookie"
import { delay, http, HttpResponse } from "msw"
import { server } from "@/stubs/server"
import userEvent from "@testing-library/user-event"
import { setPickedReturnUri } from "@/lib/pickedClient"
import App from "../App"
import { renderWithQueryClient } from "../components/tms-ui/__tests__/renderWithQueryClient"

const visit = (url: string) => window.history.replaceState(null, "", url)

beforeEach(() => Cookies.remove("tmstoken"))
afterEach(() => {
  setPickedReturnUri(undefined)
  Cookies.remove("tmstoken")
  visit("/")
})

describe("App", () => {
  test("shows the sign in card when logged out", async () => {
    renderWithQueryClient(<App />)

    expect(await screen.findByText("Log in to TMS")).toBeInTheDocument()
    expect(screen.queryByText("Linked Providers")).not.toBeInTheDocument()
  })

  test("shows a logged in user's linked providers", async () => {
    Cookies.set("tmstoken", "test-token")
    renderWithQueryClient(<App />)

    expect(await screen.findByText("Linked Providers")).toBeInTheDocument()
    // wait for the list itself, which loads after the heading
    expect(
      await screen.findByText("TACC Resource Provider")
    ).toBeInTheDocument()
    expect(screen.getByText("jarosenb@tacc")).toBeInTheDocument()
    expect(screen.queryByText("Log in to TMS")).not.toBeInTheDocument()
  })

  test("shows no provider list while it loads", async () => {
    Cookies.set("tmstoken", "test-token")
    let asked = false
    server.use(
      http.get("/resources/providers/links", async () => {
        asked = true
        await delay("infinite")
        return HttpResponse.json({})
      })
    )
    renderWithQueryClient(<App />)

    expect(await screen.findByText("Linked Providers")).toBeInTheDocument()
    await waitFor(() => expect(asked).toBe(true))
    expect(screen.queryByText("No Linked Providers")).not.toBeInTheDocument()
    expect(screen.queryByText("TACC Resource Provider")).not.toBeInTheDocument()
  })

  test("says when a logged in user has no linked providers", async () => {
    Cookies.set("tmstoken", "test-token")
    server.use(
      http.get("/resources/providers/links", () =>
        HttpResponse.json({ status: "200 OK", result: [] })
      )
    )
    renderWithQueryClient(<App />)

    expect(await screen.findByText("No Linked Providers")).toBeInTheDocument()
    expect(screen.queryByText("TACC Resource Provider")).not.toBeInTheDocument()
  })

  test("shows another app's login even to a user logged in to the portal", async () => {
    Cookies.set("tmstoken", "test-token")
    visit(
      "/?response_type=code&client_id=other-portal&redirect_uri=https%3A%2F%2Fother.example.edu%2Fcallback"
    )
    renderWithQueryClient(<App />)

    expect(await screen.findByText("Log in with TMS")).toBeInTheDocument()
    await waitFor(() =>
      expect(screen.queryByText("Linked Providers")).not.toBeInTheDocument()
    )
  })

  test("puts the way back to the gateway on the Linked Providers row", async () => {
    Cookies.set("tmstoken", "test-token")
    const returnUri = "https://gateway.example/jobs/?mode=success"
    visit(
      `/?client_return_uri=${encodeURIComponent(returnUri)}&client_name=Link%20Test`
    )
    renderWithQueryClient(<App />)

    // a gateway visit opens Link a New Provider, which has no way back of its own
    const dialog = await screen.findByRole("dialog")
    expect(
      within(dialog).queryByRole("button", {
        name: "Return to Science Gateway",
      })
    ).not.toBeInTheDocument()
    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )

    const heading = await screen.findByRole("heading", {
      name: /Linked Providers/,
    })
    const back = screen.getByRole("button", {
      name: "Return to Science Gateway",
    })
    expect(back).toHaveAttribute("href", returnUri)
    // same row as the title, after it
    expect(back.parentElement).toBe(heading.parentElement)
    expect(heading.nextElementSibling).toBe(back)
  })

  test("keeps the way back after a provider link, from the link's state", async () => {
    Cookies.set("tmstoken", "test-token")
    const returnUri = "https://gateway.example/"
    const state = JSON.stringify({
      result: "success",
      providerId: "tacc",
      providerName: "TACC Resource Provider",
      returnUri,
      clientName: "Link Test",
    })
    visit(`/?state=${encodeURIComponent(state)}`)
    renderWithQueryClient(<App />)

    await screen.findByRole("heading", { name: /Linked Providers/ })
    expect(
      screen.getAllByRole("button", { name: "Return to Science Gateway" })
    ).toHaveLength(1)
    expect(
      screen.getByRole("button", { name: "Return to Science Gateway" })
    ).toHaveAttribute("href", returnUri)
  })

  test.each([
    ["no return uri", "/?client_name=Link%20Test"],
    [
      "a return uri that isn't http(s)",
      "/?client_return_uri=javascript%3Aalert(1)&client_name=x",
    ],
    ["no gateway at all", "/"],
  ])("shows no way back with %s", async (_, url) => {
    Cookies.set("tmstoken", "test-token")
    visit(url)
    renderWithQueryClient(<App />)

    await screen.findByRole("heading", { name: /Linked Providers/ })
    expect(
      screen.queryByRole("button", { name: "Return to Science Gateway" })
    ).not.toBeInTheDocument()
  })

  test("shows the way back to a client picked on a provider card", async () => {
    const user = userEvent.setup()
    Cookies.set("tmstoken", "test-token")
    renderWithQueryClient(<App />)

    await screen.findByText("TACC Resource Provider")
    expect(
      screen.queryByRole("button", { name: "Return to Science Gateway" })
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: /Select Client/ }))
    await user.click(await screen.findByRole("menuitem", { name: /Link Test/ }))
    await user.click(
      await screen.findByRole("button", { name: "Close Dialog" })
    )

    const heading = screen.getByRole("heading", { name: /Linked Providers/ })
    const back = screen.getByRole("button", {
      name: "Return to Science Gateway",
    })
    expect(back).toHaveAttribute("href", "http://localhost:8000")
    expect(heading.nextElementSibling).toBe(back)
  })

  test("a gateway's own return uri wins over a picked client's", async () => {
    const user = userEvent.setup()
    Cookies.set("tmstoken", "test-token")
    const returnUri = "https://gateway.example/"
    const state = JSON.stringify({
      result: "success",
      providerId: "tacc",
      providerName: "TACC Resource Provider",
      returnUri,
      clientName: "Link Test",
    })
    visit(`/?state=${encodeURIComponent(state)}`)
    renderWithQueryClient(<App />)

    // the link's success dialog opens first
    await user.click(
      await screen.findByRole("button", { name: "Close Dialog" })
    )
    await user.click(
      await screen.findByRole("button", { name: /Select Client/ })
    )
    await user.click(await screen.findByRole("menuitem", { name: /Link Test/ }))
    await user.click(
      await screen.findByRole("button", { name: "Close Dialog" })
    )

    expect(
      screen.getByRole("button", { name: "Return to Science Gateway" })
    ).toHaveAttribute("href", returnUri)
  })
})
