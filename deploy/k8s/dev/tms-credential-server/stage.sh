#!/bin/bash

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

kubectl apply -f "$SCRIPT_DIR/pvc.yml"
kubectl delete job tms-stage-credential-server --ignore-not-found
kubectl apply -f "$SCRIPT_DIR/stage-job.yml"
kubectl wait --timeout=5m --for=condition=complete job/tms-stage-credential-server
