#!/bin/bash

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

kubectl delete -f "$SCRIPT_DIR/../ingress.yml" --ignore-not-found
kubectl delete -f "$SCRIPT_DIR/deploy.yml"
kubectl delete -f "$SCRIPT_DIR/config-map.yml"
