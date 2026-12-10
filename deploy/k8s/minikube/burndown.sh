#!/bin/bash
# Removes every TMS resource from the local minikube cluster. Safe to run when some or
# all of them are already gone. Postgres is left alone: postgres/burndown.sh stops it
# (keeping its PVC) and postgres/nuke.sh deletes it with its data.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

kubectl delete --ignore-not-found -f "$SCRIPT_DIR/tms-api/deploy.yml"
kubectl delete --ignore-not-found -f "$SCRIPT_DIR/tms-api/service.yml"
kubectl delete --ignore-not-found -f "$SCRIPT_DIR/tms-api/config-map.yml"
kubectl delete --ignore-not-found -f "$SCRIPT_DIR/migrator/job.yaml"
kubectl delete --ignore-not-found -f "$SCRIPT_DIR/secrets.yml"
