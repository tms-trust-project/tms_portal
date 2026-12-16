# Stage 1: Build the client
# REDIRECT_URI is optional.  Given, it's compiled into the login link; without it (CI builds
# pass none) the link leaves redirect_uri out and the server uses its own REDIRECT_URI, set
# per deployment, so one image works in every environment.
FROM node:24-slim AS node-build

ARG REDIRECT_URI
ENV REDIRECT_URI=${REDIRECT_URI}
# keep in step with the pnpm version in .github/workflows/client-ci.yml
ARG PNPM_VERSION=12.6.0
RUN npm install -g pnpm@${PNPM_VERSION}

WORKDIR /tms-ui

COPY ./services/tms-ui/package.json \
     ./services/tms-ui/pnpm-lock.yaml \
     ./services/tms-ui/pnpm-workspace.yaml \
     ./

RUN pnpm install --frozen-lockfile

COPY ./services/tms-ui/ ./

RUN pnpm run build

# Stage 2: Build the API
FROM rust@sha256:80302520b7199f0504975bca59a914015e9fee088f759875dbbc238ca9509ee1 AS rust-build

ARG SERVICE_NAME
WORKDIR /usr/local/${SERVICE_NAME}

COPY . .
RUN cargo build --release -p ${SERVICE_NAME} --locked

# Stage 3: Runtime
FROM debian:trixie-slim

ARG SERVICE_NAME

RUN apt-get update && \
    apt-get install -y --no-install-recommends \
        ca-certificates \
        libssl3 && \
    update-ca-certificates && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/* /var/cache/apt/archives/*

COPY --from=rust-build \
    /usr/local/${SERVICE_NAME}/target/release/${SERVICE_NAME} \
    /usr/local/bin/${SERVICE_NAME}

# the server serves the UI from dist/ relative to its working directory (main.rs)
WORKDIR /usr/local/tms-ui

COPY --from=node-build /tms-ui/dist ./dist

ENV RUST_LOG=debug,shared=debug
ENV SERVICE_NAME=${SERVICE_NAME}

CMD ["sh", "-c", "exec /usr/local/bin/$SERVICE_NAME"]
