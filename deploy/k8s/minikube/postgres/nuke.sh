#!/bin/bash

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

kubectl delete -f "$SCRIPT_DIR/service.yml" --ignore-not-found
kubectl delete -f "$SCRIPT_DIR/deploy.yml" --ignore-not-found
kubectl delete -f "$SCRIPT_DIR/pvc.yml" --ignore-not-found

kubectl delete job tms-init-db tms-migrator --ignore-not-found
kubectl delete configmap tms-init-db-configmap --ignore-not-found
