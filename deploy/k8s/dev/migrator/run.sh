#!/bin/bash

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

kubectl apply -f "$SCRIPT_DIR/job.yaml"
kubectl wait  --for=condition=complete --timeout=5m job/tms-migrator