#!/bin/bash

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Create the secrets
kubectl apply -f "$SCRIPT_DIR/secrets.yml"

# Start tms db
#cd "$SCRIPT_DIR/postgres/"
#./burnup.sh
#kubectl rollout status deployment/tms-postgres --timeout=5m

# Create the secrets
"$SCRIPT_DIR"/migrator/run.sh

# Start tms portal
cd "$SCRIPT_DIR/tms-api/"
./burnup.sh
kubectl rollout status deployment/tms-api --timeout=5m
