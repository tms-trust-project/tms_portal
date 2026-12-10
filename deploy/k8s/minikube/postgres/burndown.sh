#!/bin/bash

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

kubectl delete --ignore-not-found -f "$SCRIPT_DIR/deploy.yml"
