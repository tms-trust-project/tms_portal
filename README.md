# Documentation
|  |  |
| :---         | :--- |
| API docs     | https://tms-trust-project.github.io/tms-live-docs |
| docs source  | https://github.com/tapis-project/tms-live-docs    |


# Build Instructions

## Prerequistes
You'll need a rust compiler and docker.  You'll need npm if you want to build the UI.
The commands in `stack.yaml` run with [unstack](https://crates.io/crates/unstack) 0.7.1 or
later (`cargo install unstack`). It applies the overlay for the current kube context on its
own (`deploy/k8s/<environment>/stack.yaml`); earlier versions don't, and can't read every
overlay.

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
docker build -f services/tms-api/Dockerfile -t tapis/tms-api:minikube --build-arg SERVICE_NAME=tms-api .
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

For a local portal on `http://localhost:8080`, use `deploy/vars.local-dev.sh`. It holds no
values itself: it reads them from `deploy/dev.env` (gitignored) when it exists, otherwise
from the committed `deploy/dev.env.sample`. The sample holds no secrets, so copy it to
`deploy/dev.env` and fill in at least `GLOBUS_CLIENT_ID` and `GLOBUS_CLIENT_SECRET` (a Globus
app that allows `http://localhost:8080/login/callback` and `/oauth2/callback`).
```
scripts/createConfigData.sh -v deploy/vars.local-dev.sh -o <path outside the repo>/output.sql
```
`deploy/dev.env.sample` lists each value and what it is for. A value already set in
the environment takes precedence over the file, and `TMS_PORTAL_DEV_ENV` points the script
at a different file. The generated SQL contains the secrets, so write it outside the repo.
[Run locally on minikube](#run-locally-on-minikube) does all of this for you.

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

## Run locally on minikube
You need docker, [minikube](https://minikube.sigs.k8s.io/), kubectl and unstack 0.7.1 or
later. First copy `deploy/dev.env.sample` to `deploy/dev.env` and set `GLOBUS_CLIENT_ID` and
`GLOBUS_CLIENT_SECRET` (see above); everything else has working local defaults.
```
minikube start
unstack run init          # build and load the images, start postgres, migrate, seed, deploy
unstack forward api       # keep it running, then browse to http://localhost:8080/
```
With the kube context `minikube`, unstack applies the minikube overlay
(`deploy/k8s/minikube/stack.yaml`). `init`:
- builds `tapis/tms-api:minikube` and `tapis/tms-migrator:minikube` and loads them into minikube;
- applies `deploy/k8s/minikube/secrets.yml`;
- starts postgres in the cluster (deployment and service `tms-postgres`, data on a PVC) and
  creates the `tms` role and database (`deploy/k8s/minikube/postgres/burnup.sh`);
- runs the migrator job, waiting for it;
- seeds the database with `deploy/vars.local-dev.sh` (see
  [Populate db with sample data](#populate-db-with-sample-data)), writing the generated SQL
  to `~/tms/secrets/minikube-seed.sql`;
- deploys the TMS API and waits until it's serving. Before that it makes sure the cluster DNS
  resolves `host.minikube.internal`, which the API uses to reach `tms_provider` on the host
  (`deploy/k8s/minikube/ensure-host-dns.sh`; some minikube starts leave it out).

Re-running `init` after a code change rebuilds, reloads and restarts the API; the seed
leaves existing rows alone. Without unstack, load the images yourself and run
`deploy/k8s/minikube/burnup.sh`, which does every step after the build.

Log in through any approved institution with Globus. The committed sample registers a
Globus app that allows the `http://localhost:8080` callbacks.

**Linking TACC** needs a Tapis client of your own in the `tacc.tapis.io` tenant. Register one
once with `python3 scripts/registerTaccRpClient.py` (it prompts for your TACC login). It
writes the client to `deploy/dev.env` and updates the running `tms-postgres`, so no re-seed
is needed. Without it the portal works, but **Connect** for TACC fails at Tapis.

To stop: `unstack run teardown` removes the TMS resources from minikube and stops postgres,
keeping its PVC and data; then `minikube stop`. To start over from an empty database, run
`unstack nuke db` (it asks you to type `NUKE`; it deletes postgres and its PVC) before
`unstack run init`. To query the database: `kubectl exec -it deploy/tms-postgres -- psql -U tms tms_db`.
