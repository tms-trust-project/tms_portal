#!/bin/bash

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

"$SCRIPT_DIR/postgres/burnup.sh"
"$SCRIPT_DIR/tms-api/burnup.sh"
kubectl rollout status deployment/tms-api --timeout=5m
kubectl apply -f "$SCRIPT_DIR/ingress.yml"
