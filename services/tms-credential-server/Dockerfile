FROM rust@sha256:80302520b7199f0504975bca59a914015e9fee088f759875dbbc238ca9509ee1 AS builder

ARG SERVICE_NAME

WORKDIR /usr/local/tms

COPY . .

RUN cargo build --release -p ${SERVICE_NAME} --locked

# PHASE 2 - Create final docker image based on debian
# ===================================================
# Switch to final base image
FROM debian:bookworm-slim

ARG SERVICE_NAME

# Install less, vim and some required libraries.
RUN apt update && apt install -y libssl-dev libssl3 less vim-tiny coreutils
# Add user tms and create the root tms install directory
RUN useradd -m tms --uid 4873 --shell /bin/bash
RUN mkdir -p /home/tms/tms
RUN mkdir -p /home/tms/tms_local
RUN mkdir -p /home/tms/tms_server
RUN chown -R tms:tms /home/tms
RUN chmod 700 /home/tms/tms
RUN chmod 700 /home/tms/tms_local

USER tms

# Copy the server executable
WORKDIR /home/tms
COPY --from=builder \
    --chown=tms:tms \
    /usr/local/tms/target/release/${SERVICE_NAME} \
    ./tms_server/tms_server

RUN chmod 700 ./tms_server/tms_server

# Copy the resource files used during set up.
# Initial startup expects resources to be copied to be under tms_server/resources_src
COPY --from=builder --chown=tms:tms /usr/local/tms/services/${SERVICE_NAME}/resources ./tms_server/resources_src

# Start the server by default
CMD ["/home/tms/tms_server/tms_server"]

# Example sleep startup
#CMD ["/usr/bin/sleep", "10000"]
