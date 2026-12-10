#!/bin/bash

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

kubectl apply -f pvc.yml

kubectl delete -f stage-job.yml --ignore-not-found 2>/dev/null
kubectl apply -f stage-job.yml
kubectl wait --timeout=500s --for=condition=complete job/tms-stage-credential-server
