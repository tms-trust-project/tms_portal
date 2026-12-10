#!/bin/bash

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# The API calls tms_provider on the host as host.minikube.internal.
"$SCRIPT_DIR"/../ensure-host-dns.sh

kubectl apply -f "$SCRIPT_DIR/config-map.yml"
kubectl apply -f "$SCRIPT_DIR/service.yml"
kubectl apply -f "$SCRIPT_DIR/deploy.yml"

# The image tag doesn't change between local builds, so restart to pick up a newly
# loaded image, then wait until the new pod is serving.
kubectl rollout restart deployment/tms-api
kubectl rollout status deployment/tms-api --timeout=5m
