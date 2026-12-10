#!/bin/bash
# Seed vars for a local portal (minikube or cargo run on http://localhost:8080).
#
#   scripts/createConfigData.sh -v deploy/vars.local-dev.sh -o <outside the repo>/seed.sql
#
# No secret is stored in this file. Values are read at seed time from the file named by
# TMS_PORTAL_DEV_ENV, else deploy/dev.env (gitignored; your own overrides), else the
# committed deploy/dev.env.sample. The sample has no Globus credentials, so put yours in
# deploy/dev.env before seeding; without them this file exits with an error. A variable already set in your environment wins over the
# file.

_lv_dir=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
if [[ -n ${TMS_PORTAL_DEV_ENV:-} ]]; then
  _lv_env=$TMS_PORTAL_DEV_ENV
  [[ -f $_lv_env ]] || echo "vars.local-dev.sh: warning: $_lv_env not found" >&2
elif [[ -f $_lv_dir/dev.env ]]; then
  _lv_env=$_lv_dir/dev.env
else
  _lv_env=$_lv_dir/dev.env.sample
fi
echo "vars.local-dev.sh: reading $_lv_env" >&2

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

# Globus is required: a seed with an empty client id or secret stores a globus provider
# that can't log in, and re-seeding won't fix it (the inserts skip existing rows).
for _lv_v in GLOBUS_CLIENT_ID GLOBUS_CLIENT_SECRET; do
  if [[ -z ${!_lv_v} ]]; then
    echo "vars.local-dev.sh: error: $_lv_v is empty. Set it in deploy/dev.env" \
      "(copy deploy/dev.env.sample) or in the environment." >&2
    exit 1
  fi
done

for _lv_v in TACC_RP_CLIENT_ID TACC_RP_CLIENT_SECRET TAPIS_AUTH_CLIENT_ID RESOURCES_ENDPOINT; do
  [[ -n ${!_lv_v} ]] || echo "vars.local-dev.sh: warning: $_lv_v is empty" >&2
done
unset _lv_dir _lv_env _lv_v
unset -f _lv_envval
