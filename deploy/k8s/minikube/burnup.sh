#!/bin/bash
# Brings up the TMS portal in the local minikube cluster from already loaded images:
# postgres (docker on the host), the Kubernetes secrets, the migrations, the seed and the
# TMS API. `unstack run init` does the same and builds and loads the images first.
# Safe to re-run: the seed skips rows that already exist.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../../.." && pwd)"
SEED_DIR="${TMS_SECRETS_DIR:-$HOME/tms/secrets}"
SEED_FILE="$SEED_DIR/minikube-seed.sql"

cd "$REPO_ROOT"

# Start the database
./scripts/setupTmsPortalPg.sh

# Let pods resolve host.minikube.internal (postgres, tms_provider)
"$SCRIPT_DIR"/ensure-host-dns.sh

# Create the secrets
kubectl apply -f "$SCRIPT_DIR/secrets.yml"

# Run the migrations (waits for the job)
"$SCRIPT_DIR"/migrator/run.sh

# Seed from deploy/dev.env, or the committed deploy/dev.env.sample
(umask 077 && mkdir -p "$SEED_DIR" &&
  ./scripts/createConfigData.sh -v ./deploy/vars.local-dev.sh -o "$SEED_FILE")
docker exec -i tms_portal_postgres psql -v ON_ERROR_STOP=1 -U tms -d tms_db < "$SEED_FILE"

# Start tms portal
"$SCRIPT_DIR"/tms-api/burnup.sh

echo "TMS portal is running. Expose it with: kubectl port-forward svc/tms-api 8080:8080"
