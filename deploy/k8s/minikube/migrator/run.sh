#!/bin/bash
# Runs the migrations as a one-off Job and waits for it to finish. A finished Job can't
# be re-applied, so an earlier one is deleted first.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Right after `minikube start`, cluster DNS may not be up yet, and the job couldn't
# resolve host.minikube.internal.
kubectl -n kube-system rollout status deployment/coredns --timeout=120s

kubectl delete job tms-migrator --ignore-not-found --wait=true
kubectl apply -f "$SCRIPT_DIR/job.yaml"

if ! kubectl wait --for=condition=complete job/tms-migrator --timeout=180s; then
  echo "error: the migrator job didn't complete; its log:" >&2
  kubectl logs job/tms-migrator --tail=30 >&2 || true
  exit 1
fi
