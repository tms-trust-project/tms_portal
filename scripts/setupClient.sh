#!/bin/bash
#set -xv

set -e

# run from the UI directory, wherever the script is called from
cd "$(dirname "$0")/../services/tms-ui"

# The UI's login link is built for REDIRECT_URI when it's set (it must be an allowed redirect
# of the tms client), e.g. REDIRECT_URI=http://localhost:8080/ scripts/setupClient.sh.
# Without it the link leaves redirect_uri out, and the server uses its own REDIRECT_URI.
# `-e REDIRECT_URI` passes it into the container only when it's set here.

# installs the pnpm version pinned by packageManager in services/tms-ui/package.json
docker run --rm -e REDIRECT_URI -v "$(pwd):/app" -w /app node:24 \
  /bin/bash -c 'npm install -g "$(node -p "require(\"./package.json\").packageManager")" && pnpm install && pnpm run build'
