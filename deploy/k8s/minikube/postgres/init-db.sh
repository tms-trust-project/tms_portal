#!/bin/bash

set -e

TMS_DB_HOST="${TMS_DB_HOST:-tms-postgres}"
TMS_DB_PORT="${TMS_DB_PORT:-5432}"
DB_USER=postgres
DB_NAME=tms_db
TMS_DB_USER=tms
TMS_DB_SCHEMA=tms

PSQL_CMD="psql --host=${TMS_DB_HOST} --port=${TMS_DB_PORT}"

if [ -z "${POSTGRES_PASSWORD}" ]; then
  echo "Please set env var POSTGRES_PASSWORD before running this script"
  exit 1
fi

if [ -z "${TMS_DB_USER_PASSWORD}" ]; then
  echo "Please set env var TMS_DB_USER_PASSWORD before running this script"
  exit 1
fi

export PGPASSWORD="${POSTGRES_PASSWORD}"

echo "SELECT 'CREATE DATABASE ${DB_NAME} ENCODING=\"UTF8\" LC_COLLATE=\"en_US.utf8\" LC_CTYPE=\"en_US.utf8\" ' \
  WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = '${DB_NAME}')\gexec" \
  | $PSQL_CMD --username="${DB_USER}"

$PSQL_CMD --username="${DB_USER}" --dbname="${DB_NAME}" -q <<EOB
DO \$\$
BEGIN
  CREATE ROLE ${TMS_DB_USER} WITH LOGIN;
  EXCEPTION WHEN DUPLICATE_OBJECT THEN
  RAISE NOTICE 'User already exists. User name: ${TMS_DB_USER}';
END
\$\$;
ALTER USER ${TMS_DB_USER} WITH ENCRYPTED PASSWORD '${TMS_DB_USER_PASSWORD}';
GRANT ALL PRIVILEGES ON DATABASE ${DB_NAME} TO ${TMS_DB_USER};
CREATE SCHEMA IF NOT EXISTS ${TMS_DB_SCHEMA} AUTHORIZATION ${TMS_DB_USER};
ALTER ROLE ${TMS_DB_USER} SET search_path = ${TMS_DB_SCHEMA};
EOB
