#!/bin/bash

set -e
#!/bin/bash

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Start tms db
#cd "$here/postgres/"
#./burnup.sh
#kubectl rollout status deployment/tms-postgres --timeout=5m

# Start tms portal
cd "$SCRIPT_DIR/tms-api/"
./burnup.sh
kubectl rollout status deployment/tms-api --timeout=5m
