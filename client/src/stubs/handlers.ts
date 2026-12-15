import { http, HttpResponse, delay } from "msw"
import { delegations, providerLinks } from "./collections"

const providerStubs = [
  {
    id: "tacc",
    name: "TACC Resource Provider",
    clientId: "tms_dev_client_id_2",
    oauth2TokenUrl: "https://tacc.tapis.io/v3/oauth2/tokens",
    userInfoUrl: "",
  },
]

const whoamiStub = {
  name: "Jake Rosenberg",
  username: "dbddf86d-a94e-4dc8-aa3e-19fe8a58fa7f@globus",
  idpDisplayName: "University of Texas at Austin",
  organization: "University of Texas at Austin",
}

const institutionStubs = [
  {
    id: "utexas",
    name: "The University of Texas at Austin",
    enabled: true,
    idp_config: {
      globus: {
        redirect_idp_domain: "utexas.edu",
        idp_logout_url:
          "https://enterprise.login.utexas.edu/idp/profile/Logout",
      },
    },
  },
  {
    id: "uchicago",
    name: "University of Chicago",
    enabled: true,
    idp_config: {
      globus: {
        redirect_idp_domain: "uchicago.edu",
        idp_logout_url: "https://shibboleth2.uchicago.edu/idp/profile/Logout",
      },
    },
  },
]

const resourceStubs: Record<string, string>[] = [
  {
    id: "cffc01ff-a85d-437c-aebb-a42e05b817a9",
    name: "Stampede",
    description: "Stampede at TACC",
    provider_id: "tacc",
    provider_name: "TACC Resource Provider",
  },
  {
    id: "131d94fb-984e-4ce5-8f4f-adb965e7bc47",
    name: "Frontera",
    description: "Frontera at TACC",
    provider_id: "tacc",
    provider_name: "TACC Resource Provider",
  },
  {
    id: "7982b11e-f823-491e-9863-1096588f98f1",
    name: "Vista",
    description: "Vista at TACC",
    provider_id: "tacc",
    provider_name: "TACC Resource Provider",
  },
]

const providerLinksStub = {
  status: "200 OK",
  result: [
    {
      id: 110,
      tms_identity: "dbddf86d-a94e-4dc8-aa3e-19fe8a58fa7f@globus",
      rp_account: "jarosenb@tacc",
      rp_id: "tacc",
      resource_provider_name: "TACC Resource Provider",
      last_login: "2026-09-18T16:41:52.290532+00:00",
      enabled: true,
    },
  ],
}

export function initializeCollections() {
  delegations.clear()
  providerLinks.clear()
  providerLinks.create(providerLinksStub.result[0])
}

initializeCollections()

const delegationsStub = {
  status: "200 OK",
  result: [
    {
      id: 103,
      client_id: "cae18f23-f67c-49e2-926c-695f496c9c58",
      client_name: "Link Test",
      rp_account: "jarosenb@tacc",
      expires_at: "2026-10-24T22:25:40.895247+00:00",
      created: "2026-09-24T22:25:40.918287+00:00",
      updated: "2026-09-24T22:25:40.918287+00:00",
      tms_identity: "dbddf86d-a94e-4dc8-aa3e-19fe8a58fa7f@globus",
      rp_id: "tacc",
    },
  ],
}

const clientsStub = {
  status: "200 OK",
  result: [
    {
      id: "linktest",
      rp_id: "tacc",
      name: "Link Test",
      enabled: true,
      created: "2026-11-01T00:00:00+00:00",
      updated: "2026-11-01T00:00:00+00:00",
    },
    {
      id: "tms",
      rp_id: null,
      name: "Tms Service",
      enabled: true,
      created: "2026-11-01T00:00:00+00:00",
      updated: "2026-11-01T00:00:00+00:00",
    },
    {
      id: "retired",
      rp_id: "tacc",
      name: "Retired Gateway",
      enabled: false,
      created: "2026-11-01T00:00:00+00:00",
      updated: "2026-11-01T00:00:00+00:00",
    },
  ],
}

// GET /clients/{client_id}'s allowed_redirects, by client_id
const clientRedirectsStub: Record<string, string[]> = {
  linktest: ["http://localhost:8000/oauth-callback", "http://localhost:8000"],
  retired: ["http://localhost:8001/"],
}

export const handlers = [
  // Add global delay of 5ms to prevent skipping render of loading states
  http.all("*", async () => {
    await delay(5)
  }),
  http.get("/login/whoami", () => {
    return HttpResponse.json({ result: whoamiStub })
  }),

  // public, like the base server: the sign in card lists institutions before login
  http.get("/institutions", () => {
    return HttpResponse.json({ status: "200 OK", result: institutionStubs })
  }),

  http.get("/resources/providers", () => {
    return HttpResponse.json({ result: providerStubs })
  }),
  http.get("/resources/providers/links", () => {
    const providerLinksList = providerLinks.findMany()
    return HttpResponse.json({ status: "200 OK", result: providerLinksList })
  }),
  http.get("/delegations", async () => {
    const delegationList = delegations.findMany()
    return HttpResponse.json({ status: "200 OK", result: delegationList })
  }),
  http.delete<{ clientName: string; id: string }>(
    "/delegations/:clientName/:id",
    ({ params }) => {
      delegations.delete((q) =>
        q.where({ client_name: params.clientName, id: parseInt(params.id) })
      )
      return HttpResponse.json({})
    }
  ),
  http.delete<{ id: string }>(
    "/resources/providers/links/:id",
    ({ params }) => {
      providerLinks.delete((q) => q.where({ id: parseInt(params.id) }))
      return HttpResponse.json(providerLinksStub)
    }
  ),
  http.post("/delegations", async () => {
    await delegations.create(delegationsStub.result[0])
    return HttpResponse.json({})
  }),

  http.get<{ provider: string; userId: string }>(
    "/resources/:provider_id/:provider_account_id",
    () => {
      return HttpResponse.json({
        result: resourceStubs,
      })
    }
  ),
  http.get("/clients", () => {
    return HttpResponse.json(clientsStub)
  }),

  http.get("/clients/:clientId", ({ params }) => {
    const client = clientsStub.result.find(({ id }) => id === params.clientId)
    if (!client) return HttpResponse.json({}, { status: 404 })
    return HttpResponse.json({
      status: "200 OK",
      result: {
        id: client.id,
        name: client.name,
        enabled: client.enabled,
        created: client.created,
        updated: client.updated,
        allowed_redirects: clientRedirectsStub[client.id] ?? [],
      },
    })
  }),
]
