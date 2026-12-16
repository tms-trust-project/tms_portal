/// <reference types="vitest/config" />
import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, searchForWorkspaceRoot } from "vite"

// REDIRECT_URI is optional.  A client built with it sends it to /login as redirect_uri; one
// built without it (every CI image) sends none, and the server uses its own REDIRECT_URI,
// set per deployment (deploy/k8s/*/tms-api/deploy.yml).  Either way it must be one of the
// tms client's allowed redirects.  The tests expect this redirect uri, so it's the default
// under Vitest (`vitest run` then works without the REDIRECT_URI the `pnpm test` script sets).
const TEST_REDIRECT_URI = "https://tms-portal.savanna.tacc.cloud/"
const redirectUri =
  process.env.REDIRECT_URI?.trim() ||
  (process.env.VITEST ? TEST_REDIRECT_URI : undefined)

// /login turns away a redirect uri that isn't an absolute http(s) url, so a build given one
// stops here.  (URL.canParse alone isn't enough: it reads "localhost:8080" as a scheme.)
function checkRedirectUri(uri: string | undefined) {
  if (!uri) return
  const protocol = URL.canParse(uri) ? new URL(uri).protocol : undefined
  if (protocol !== "http:" && protocol !== "https:") {
    throw new Error(
      `REDIRECT_URI must be an absolute http(s) URL, got "${uri}"`
    )
  }
}

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  if (command === "build") checkRedirectUri(redirectUri)
  return {
    plugins: [react(), tailwindcss()],
    define: {
      // null when the build has none: the login link then leaves redirect_uri out
      __REDIRECT_URI__: JSON.stringify(redirectUri ?? null),
    },
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },
    // Under Vitest only, also allow the repo's specs/ folder, where the contract test
    // (useListInstitutions.contract.test.ts) reads the server's OpenAPI spec.  The dev
    // server keeps Vite's default and can't read files outside services/tms-ui/.
    ...(process.env.VITEST && {
      server: {
        fs: {
          allow: [
            searchForWorkspaceRoot(process.cwd()),
            path.resolve(import.meta.dirname, "../../specs"),
          ],
        },
      },
    }),

    test: {
      globals: true,
      environment: "jsdom",
      setupFiles: ["./vitest.setup.ts"],
      coverage: {
        exclude: ["src/components/ui/**", "src/stubs/**", "src/lib/utils.ts"],
        thresholds: {
          statements: 80,
          branches: 85,
          functions: 80,
          lines: 80,
        },
      },
    },
  }
})
