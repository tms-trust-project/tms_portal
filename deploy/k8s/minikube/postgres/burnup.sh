#!/bin/bash

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

kubectl apply -f "$SCRIPT_DIR/pvc.yml"
kubectl apply -f "$SCRIPT_DIR/service.yml"
kubectl apply -f "$SCRIPT_DIR/deploy.yml"
