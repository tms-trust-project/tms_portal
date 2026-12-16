import { fireEvent, screen, waitFor } from "@testing-library/react"
import { delay, http, HttpResponse } from "msw"
import { server } from "@/stubs/server"
import { UnlinkButton } from "../UnlinkButton"
import { renderWithQueryClient } from "./renderWithQueryClient"

describe("UnlinkButton", () => {
  test("shows why a disconnect failed", async () => {
    server.use(
      http.delete("/resources/providers/links/:id", () =>
        HttpResponse.json({}, { status: 500 })
      )
    )
    renderWithQueryClient(<UnlinkButton providerLinkId={1} />)

    fireEvent.click(screen.getByRole("button", { name: /Disconnect/ }))

    expect(await screen.findByText("Disconnect failed")).toBeInTheDocument()
    expect(screen.getByText(/the server answered 500/)).toBeInTheDocument()
    // it can be tried again
    expect(screen.getByRole("button", { name: /Disconnect/ })).toBeEnabled()
  })

  test("disables Disconnect while the request is in flight", async () => {
    server.use(
      http.delete("/resources/providers/links/:id", async () => {
        await delay("infinite")
        return HttpResponse.json({})
      })
    )
    renderWithQueryClient(<UnlinkButton providerLinkId={1} />)

    fireEvent.click(screen.getByRole("button", { name: /Disconnect/ }))

    await waitFor(() =>
      expect(screen.getByRole("button", { name: /Disconnect/ })).toBeDisabled()
    )
  })

  test("refreshes the provider links after a failure too", async () => {
    let listed = 0
    server.use(
      http.delete("/resources/providers/links/:id", () =>
        HttpResponse.json({}, { status: 500 })
      ),
      http.get("/resources/providers/links", () => {
        listed++
        return HttpResponse.json({ status: "200 OK", result: [] })
      })
    )
    const { queryClient } = renderWithQueryClient(
      <UnlinkButton providerLinkId={1} />
    )
    await queryClient.prefetchQuery({
      queryKey: ["providerLinks"],
      queryFn: () => [],
    })

    fireEvent.click(screen.getByRole("button", { name: /Disconnect/ }))

    await screen.findByText("Disconnect failed")
    expect(queryClient.getQueryState(["providerLinks"])?.isInvalidated).toBe(
      true
    )
    expect(listed).toBe(0) // nothing on screen uses the list here
  })
})
