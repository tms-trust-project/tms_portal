#!/bin/bash

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

kubectl delete -f "$SCRIPT_DIR/deploy.yml"
kubectl delete -f "$SCRIPT_DIR/config-map.yml"
