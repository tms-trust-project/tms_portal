#!/bin/bash

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

kubectl delete -f "$SCRIPT_DIR/stage-job.yml" --ignore-not-found
kubectl delete -f "$SCRIPT_DIR/ingress.yml" --ignore-not-found
kubectl delete -f "$SCRIPT_DIR/deploy.yml" --ignore-not-found
kubectl delete -f "$SCRIPT_DIR/service.yml" --ignore-not-found
kubectl delete -f "$SCRIPT_DIR/pvc.yml" --ignore-not-found
