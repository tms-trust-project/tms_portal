#!/usr/bin/env python3
"""
Registers your own Tapis OAuth2 client in the tacc.tapis.io tenant, so a local TMS portal
can link TACC as a resource provider. Only needed to test the TACC link; login and the rest
of the portal work without it.

    python3 scripts/registerTaccRpClient.py [--base-url http://localhost:8080]

It prompts for your TACC username and password (the password isn't echoed), creates the
client tms-portal-local-<username> with the callback <base-url>/resources/providers/callback
(or reuses it, fixing the callback), and then:
  - writes TACC_RP_CLIENT_ID and TACC_RP_CLIENT_SECRET to deploy/dev.env (gitignored;
    created from deploy/dev.env.sample if missing), so every later seed uses them;
  - updates the `tacc` provider row in a running local database, so an already seeded
    database uses them too: tms-postgres in minikube (kube context "minikube"), else the
    tms_portal_postgres docker container.

Neither the password, the Tapis token nor the client secret is printed.
"""
import argparse
import getpass
import json
import re
import shutil
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

TENANT = "https://tacc.tapis.io"
PG_CONTAINER = "tms_portal_postgres"
MINIKUBE_PG_DEPLOYMENT = "deploy/tms-postgres"
DEPLOY_DIR = Path(__file__).resolve().parent.parent / "deploy"
DEV_ENV = DEPLOY_DIR / "dev.env"
DEV_ENV_SAMPLE = DEPLOY_DIR / "dev.env.sample"


def call(method, path, body=None, token=None):
    req = urllib.request.Request(
        TENANT + path,
        method=method,
        data=json.dumps(body).encode() if body is not None else None,
        headers={"Content-Type": "application/json"},
    )
    if token:
        req.add_header("X-Tapis-Token", token)
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return resp.status, json.load(resp)
    except urllib.error.HTTPError as err:
        try:
            return err.code, json.load(err)
        except ValueError:
            return err.code, {"message": err.reason}


def fail(message):
    sys.exit(f"error: {message}")


def register(callback):
    # TACC usernames are lowercase; normalizing keeps one client per user
    username = input("TACC username: ").strip().lower()
    if not re.fullmatch(r"[a-z0-9][a-z0-9._-]*", username):
        fail("enter your TACC username (letters, digits, '.', '_' or '-')")
    password = getpass.getpass("TACC password: ")
    if not password:
        fail("a password is required")

    status, data = call(
        "POST",
        "/v3/oauth2/tokens",
        {"username": username, "password": password, "grant_type": "password"},
    )
    del password
    if status != 200:
        fail(f"couldn't get a Tapis token ({status}): {data.get('message')}")
    token = data["result"]["access_token"]["access_token"]

    client_id = f"tms-portal-local-{username}"
    status, data = call(
        "POST",
        "/v3/oauth2/clients",
        {
            "client_id": client_id,
            "callback_url": callback,
            "display_name": "TMS portal (local)",
            "description": "Resource-provider link for a local TMS portal",
        },
        token,
    )
    if status in (200, 201):
        client = data["result"]
        print(f"created Tapis client {client_id}")
    else:
        # registered by an earlier run: reuse it, and make sure the callback is right
        got, existing = call("GET", f"/v3/oauth2/clients/{client_id}", token=token)
        if got != 200:
            fail(f"couldn't create the client ({status}): {data.get('message')}")
        client = existing["result"]
        if client.get("callback_url") != callback:
            put, updated = call(
                "PUT", f"/v3/oauth2/clients/{client_id}", {"callback_url": callback}, token
            )
            if put != 200:
                fail(f"couldn't update the callback ({put}): {updated.get('message')}")
            client = updated["result"] or client
        print(f"reusing Tapis client {client_id}")

    client_key = client.get("client_key")
    if not client_key:
        fail(
            f"Tapis didn't return the key for {client_id}. Delete the client "
            f"(DELETE {TENANT}/v3/oauth2/clients/{client_id}) and run this again."
        )
    return client_id, client_key


def write_dev_env(client_id, client_key):
    if not DEV_ENV.exists():
        shutil.copyfile(DEV_ENV_SAMPLE, DEV_ENV)
    text = DEV_ENV.read_text()
    for name, value in (("TACC_RP_CLIENT_ID", client_id), ("TACC_RP_CLIENT_SECRET", client_key)):
        line = f"{name}={value}"
        text, count = re.subn(rf"^(export )?{name}=.*$", lambda _: line, text, flags=re.M)
        if not count:
            text += f"\n{line}\n"
    DEV_ENV.write_text(text)
    DEV_ENV.chmod(0o600)
    print(f"wrote TACC_RP_CLIENT_ID and TACC_RP_CLIENT_SECRET to {DEV_ENV}")


def quiet(cmd):
    try:
        return subprocess.run(cmd, capture_output=True, text=True)
    except FileNotFoundError:
        return None


def psql_command():
    """The command that runs psql in the running local database, or None."""
    psql = ["psql", "-v", "ON_ERROR_STOP=1", "-U", "tms", "-d", "tms_db", "-q", "-t", "-A"]
    # Only ever the minikube cluster, never whatever cluster the kube context points at.
    context = quiet(["kubectl", "config", "current-context"])
    if context and context.returncode == 0 and context.stdout.strip() == "minikube":
        found = quiet(["kubectl", "--context", "minikube", "get", MINIKUBE_PG_DEPLOYMENT])
        if found and found.returncode == 0:
            return ["kubectl", "--context", "minikube", "exec", "-i",
                    MINIKUBE_PG_DEPLOYMENT, "--"] + psql
    running = quiet(["docker", "ps", "-q", "-f", f"name=^{PG_CONTAINER}$"])
    if running and running.returncode == 0 and running.stdout.strip():
        return ["docker", "exec", "-i", PG_CONTAINER] + psql
    return None


def update_db(client_id, client_key):
    command = psql_command()
    if command is None:
        print("no local database is running; the next seed will use the new client")
        return

    def literal(value):
        return "'" + value.replace("'", "''") + "'"

    sql = (
        "update identity_providers set oauth2_client_id = "
        f"{literal(client_id)}, oauth2_client_secret = {literal(client_key)}, "
        "updated = now() where id = 'tacc';\n"
        "select oauth2_client_id from identity_providers where id = 'tacc';\n"
    )
    result = subprocess.run(
        command,
        input=sql,
        capture_output=True,
        text=True,
    )
    if result.returncode != 0:
        fail(f"couldn't update the tacc provider row: {result.stderr.strip()}")
    if client_id not in result.stdout:
        print("the database has no tacc provider row yet; the next seed will create it")
        return
    print("updated the tacc provider row in the local database")


def main():
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("--base-url", default="http://localhost:8080",
                        help="the portal's base url (default: http://localhost:8080)")
    args = parser.parse_args()
    callback = args.base_url.rstrip("/") + "/resources/providers/callback"

    client_id, client_key = register(callback)
    write_dev_env(client_id, client_key)
    update_db(client_id, client_key)
    print(f"client_id: {client_id}\ncallback_url: {callback}")


if __name__ == "__main__":
    main()
