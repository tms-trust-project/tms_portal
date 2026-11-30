#!/bin/bash
#set -xv
cd ../
docker run -it -v "$(pwd)/client:$(pwd)/client" -w "$(pwd)/client"  node:24 /bin/bash -c 'npm install -g pnpm && pnpm install && pnpm run build'