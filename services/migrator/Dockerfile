# Stage 1: Build the migrator
FROM rust@sha256:80302520b7199f0504975bca59a914015e9fee088f759875dbbc238ca9509ee1 AS rust-build

WORKDIR /usr/local/migrator

COPY . .
RUN cargo build --release -p migrator --locked

# Stage 2: Runtime
FROM debian:trixie-slim

RUN apt-get update && \
    apt-get install -y --no-install-recommends \
        ca-certificates \
        libssl3 && \
    update-ca-certificates && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/* /var/cache/apt/archives/*

COPY --from=rust-build \
    /usr/local/migrator/target/release/migrator \
    /usr/local/bin/migrator

COPY ./services/migrator/migrations /usr/local/share/migrator/migrations

ENV RUST_LOG=debug,shared=debug

CMD ["sh", "-c", "exec /usr/local/bin/migrator"]
