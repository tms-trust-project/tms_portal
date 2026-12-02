import { loginHref } from "./loginHref"

const params = (href: string) => new URL(href, "http://localhost").searchParams

describe("loginHref", () => {
  test("logs in through the institution and returns to the redirect uri", () => {
    const href = loginHref("utexas")
    expect(href.startsWith("/login?")).toBe(true)
    expect(Object.fromEntries(params(href))).toEqual({
      idp_id: "globus_idp",
      redirect_uri: __REDIRECT_URI__,
      institution: "utexas",
    })
  })

  test("leaves redirect_uri out when the client was built without one", () => {
    const href = loginHref("utexas", null)
    expect(Object.fromEntries(params(href))).toEqual({
      idp_id: "globus_idp",
      institution: "utexas",
    })
    expect(href).not.toContain("undefined")
  })

  test("sends the redirect uri it's given", () => {
    const search = params(loginHref("utexas", "http://localhost:8080/"))
    expect(search.get("redirect_uri")).toBe("http://localhost:8080/")
  })

  test("encodes values so they can't add parameters", () => {
    const search = params(loginHref("a&idp_id=other"))
    expect(search.get("institution")).toBe("a&idp_id=other")
    expect(search.getAll("idp_id")).toEqual(["globus_idp"])
  })
})
