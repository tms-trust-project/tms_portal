#!/bin/bash

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

kubectl apply -f "$SCRIPT_DIR/pvc.yml"
kubectl apply -f "$SCRIPT_DIR/service.yml"
kubectl apply -f "$SCRIPT_DIR/deploy.yml"
kubectl rollout status deployment/tms-postgres --timeout=5m

kubectl delete configmap tms-init-db-configmap --ignore-not-found
kubectl create configmap tms-init-db-configmap --from-file "$SCRIPT_DIR/init-db.sh"

kubectl delete job tms-init-db --ignore-not-found
kubectl apply -f "$SCRIPT_DIR/init-db-job.yml"
kubectl wait --for=condition=complete --timeout=5m job/tms-init-db
