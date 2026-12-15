#!/bin/bash

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

kubectl delete job tms-migrator --ignore-not-found --wait=true
kubectl apply -f "$SCRIPT_DIR/job.yaml"
kubectl wait --for=condition=complete --timeout=5m job/tms-migrator
