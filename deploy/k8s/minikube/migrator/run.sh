#!/bin/bash
# Runs the migrations as a one-off Job and waits for it to finish. A finished Job can't
# be re-applied, so an earlier one is deleted first.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

kubectl delete job tms-migrator --ignore-not-found --wait=true
kubectl apply -f "$SCRIPT_DIR/job.yaml"

if ! kubectl wait --for=condition=complete --timeout=5m job/tms-migrator; then
  echo "error: the migrator job didn't complete; its log:" >&2
  kubectl logs job/tms-migrator --tail=30 >&2 || true
  exit 1
fi
