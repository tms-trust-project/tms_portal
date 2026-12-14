# Documentation
|  |  |
| :---         | :--- |
| API docs     | https://tms-trust-project.github.io/tms-live-docs |
| docs source  | https://github.com/tapis-project/tms-live-docs    |


# Build Instructions

## Prerequistes
You'll need a rust compiler and docker.  You'll need npm if you want to build the UI.
The commands in `stack.yaml` run with [unstack](https://crates.io/crates/unstack) 0.3.0 or
later (`cargo install unstack`); earlier versions only read `stack.json`.

## Rust Build
```
cargo clean
cargo build ( or cargo build --release )
```

## Setup the database
```
scripts/setupTmsPortalPg.sh (or if you want use a custom port scripts/setupTmsPortalPg.sh -p <portnum>)
```

## Build the UI (only if you want to run the UI locally)
After a login the portal goes back to its own url, which must be one of the `tms` client's
allowed redirects (`BASE_URL` and `BASE_URL/` in the sample data; they're matched exactly, so
mind the trailing slash).  It comes from `REDIRECT_URI`, in one of two places:

- **the server** (the usual way): set `REDIRECT_URI` where the portal runs (see [Run](#run)).
  The k8s deployments set it in `deploy/k8s/*/tms-api/deploy.yml`, so one image works in
  every environment, and CI builds the image without one.
- **the UI build** (optional): a UI built with `REDIRECT_URI` sends it to `/login` as
  `redirect_uri`, which then wins over the server's.

```
cd client
pnpm install
pnpm build                                  # uses the server's REDIRECT_URI
REDIRECT_URI=http://localhost:8080/ pnpm build   # or builds the url in
```
or, without node/pnpm installed, build it in docker (the `ui` component's `run` command in
`stack.yaml` does this for `vars.tms-redirect-uri`):
```
scripts/setupClient.sh
REDIRECT_URI=https://<portal host>/ scripts/setupClient.sh
```

The portal serves the UI from `dist/` in its working directory.  If you're running from the
top level of the git repo, create a symlink:
`ln -s ./client/dist/ ./dist`

The portal's docker image builds the UI itself.  The `REDIRECT_URI` build arg is optional, as
above.  The `api` component's `build` command in `stack.yaml` passes `vars.tms-redirect-uri`
(`http://localhost:8080/`; for another url, `unstack -t tms-redirect-uri https://<portal host>/
build api`), and its `load` command loads the image into minikube (it skips the load when
minikube isn't installed):
```
docker build -f services/tms-api/Dockerfile -t tapis/tms-api:local --build-arg SERVICE_NAME=tms-api .
```

## Create the schema
run the following command to create the schema from the tms_server project.  It will download the 
sqlx migration files directly from that project, and apply them.
```
scripts/migrate.sh
```

scripts/migrate.sh -? will give all of the command line options.  There are default values for everything,
so you only need those parameters if you want to change something - for example the port.

The schema is created the first time that you run the portal.
```
export TMS_PORTAL_DB_PASSWORD=tms_password
export TMS_PORTAL_DB_HOST=localhost
```
If you changed the port, you may need this also:
```
export TMS_PORTAL_DB_PORT=<tms_db_port>
```

## Populate db with sample data
Copy `deploy/vars.sh`, fill in the installation-specific values, and use the
configuration script to generate the seed SQL.
```
scripts/createConfigData.sh -v deploy/vars.sh
```
The script creates `output.sql`; it does not modify the database. Review the
file, then apply it explicitly when ready:
```
docker exec -i tms_portal_postgres \
  psql -v ON_ERROR_STOP=1 -U tms -d tms_db < output.sql
```
Run `scripts/createConfigData.sh -?` to see the generation and key options.

The `deploy/tms_portal_dev_config.sql` file is a template. The initial values will be
different for each installation.

The inserts are `ON CONFLICT DO NOTHING`, so re-running the seed doesn't change existing rows.
A database seeded before the OAuth2 endpoints in `http_config` were corrected advertises
`/oauth2/authorization` and `/oauth2/token` in its OpenID discovery document; point them at the
real routes with:
```
update configuration
   set config_value = config_value || '{"authorization_endpoint": "oauth2/authorize",
                                        "token_endpoint": "oauth2/tokens"}'
 where config_name = 'http_config';
```

## Configure the approved institutions
Every login goes through an approved institution: Globus sends the user straight to the
institution's own login page (`redirect_idp_domain`) and requires an identity from its domain
(`session_required_single_domain`), and the portal checks the identity again when Globus
redirects back.  The institutions are read at startup from a JSON file; the server won't
start without it.
```
export TMS_PORTAL_INSTITUTIONS_CONFIG_FILE=$PWD/deploy/institutions.sample.json
```
Each entry has an `id` (what the client sends as `institution`), a `name`, `enabled`, and
`idp_config.globus` with the `redirect_idp_domain` registered with Globus (e.g. `utexas.edu`)
and the `idp_logout_url` of the institution's own IdP sign-out page (empty if it has none).
The k8s deployments mount the same file from their ConfigMap
(`deploy/k8s/*/tms-api/config-map.yml`).

## Configure the client picker
The home page's client picker lists the clients from `GET /clients` that have a `uri`, and
links each one back to its gateway.  The clients table has no description or web address, so
those come from an optional JSON file, keyed by `client_id` (the `clients.client_id` column):
```
export TMS_PORTAL_CLIENTS_CONFIG_FILE=$PWD/deploy/clients.sample.json
```
Each entry has a `client_id`, and optionally a `description` and a `uri` (http or https).  The
file is read at startup, and the server won't start if it can't be read or an entry is
invalid.  Without the variable, `/clients` lists every client with a null `description` and
`uri`, so the picker has nothing to offer.  The local k8s deployment mounts `clients.json` from
its ConfigMap (`deploy/k8s/local/tms-api/config-map.yml`); its `local-tapisauth` stands for the
`TAPIS_AUTH_CLIENT_ID` in your vars file, so replace it with yours (`SELECT client_id, name FROM
clients;`).  The dev deployment's ConfigMap starts with an empty list.

The Globus identity provider's scope should include
`urn:globus:auth:scope:auth.globus.org:view_identity_set` (the sample data does), so a user
can log in with an institution identity linked to a Globus account whose primary identity is
from somewhere else.  For an existing database:
```
update identity_providers
   set scope = 'openid profile email urn:globus:auth:scope:auth.globus.org:view_identity_set'
 where id = 'globus';
```

## Run
Set the url logins return to, unless the UI was built with one (see
[Build the UI](#build-the-ui-only-if-you-want-to-run-the-ui-locally)).  The server won't start
if it isn't an absolute http(s) url, and without it (or a built-in one) logins go back to the
sign in page with `?error=login_unavailable`:
```
export REDIRECT_URI=http://localhost:8080/
cargo run
```
Point the browser at http://localhost:8080/

Now the portal should be fully functional.  Log Out ends the Globus session and, when the
institution has an `idp_logout_url`, Globus's sign-out page links on to the institution's
own sign-out, so the next login asks for credentials again.  For tacc resource provider, you
can go to tacc.tapis.io, and from the chrome dev tools, you can clear the cookies to force a
new auth check.

