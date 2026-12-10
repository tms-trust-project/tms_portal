#!/bin/bash
# Seed vars for a local portal (minikube or cargo run on http://localhost:8080).
#
#   cp deploy/dev.env.sample deploy/dev.env    # then fill in deploy/dev.env
#   scripts/createConfigData.sh -v deploy/vars.local-dev.sh -o <outside the repo>/seed.sql
#
# No secret is stored in this file. Values are read at seed time from deploy/dev.env
# (gitignored), or from the file named by TMS_PORTAL_DEV_ENV. A variable already set
# in your environment wins over the file.

_lv_env=${TMS_PORTAL_DEV_ENV:-$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/dev.env}
[[ -f $_lv_env ]] || echo "vars.local-dev.sh: warning: $_lv_env not found; copy deploy/dev.env.sample" >&2

# Print one KEY's value from a dotenv file without sourcing it, so no other name in
# the file (BASE_URL, say) can change createConfigData.sh's settings.
_lv_envval() {
  grep -E "^(export )?$2=" "$1" 2>/dev/null | tail -1 | cut -d= -f2- | sed -E "s/^['\"]//; s/['\"]$//"
}

for _lv_v in GLOBUS_CLIENT_ID GLOBUS_CLIENT_SECRET \
             TACC_RP_CLIENT_ID TACC_RP_CLIENT_SECRET \
             TMS_PROTO_CLIENT_ID TMS_PROTO_CLIENT_SECRET \
             TAPIS_AUTH_CLIENT_ID TAPIS_TEST_TENANT_CLIENT_ID TAPIS_TEST_TENANT_CLIENT_SECRET \
             RESOURCES_ENDPOINT; do
  [[ -n ${!_lv_v} ]] || printf -v "$_lv_v" '%s' "$(_lv_envval "$_lv_env" "$_lv_v")"
  export "$_lv_v"
done

for _lv_v in GLOBUS_CLIENT_ID GLOBUS_CLIENT_SECRET TACC_RP_CLIENT_ID TACC_RP_CLIENT_SECRET \
             TAPIS_AUTH_CLIENT_ID RESOURCES_ENDPOINT; do
  [[ -n ${!_lv_v} ]] || echo "vars.local-dev.sh: warning: $_lv_v is empty" >&2
done
unset _lv_env _lv_v
unset -f _lv_envval
