#!/bin/bash

set -e
#!/bin/bash

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Start tms portal
cd "$SCRIPT_DIR/tms-api/"
kubectl rollout status deployment/tms-api --timeout=5m

Start tms db
cd "$SCRIPT_DIR/postgres/"
./burnup.sh
kubectl rollout status deployment/tms-postgres --timeout=5m

# Start tms portal
cd "$SCRIPT_DIR/tms-api/"
./burnup.sh
kubectl rollout status deployment/tms-api --timeout=5m

kubectl apply -f "$SCRIPT_DIR/ingress.yml"
