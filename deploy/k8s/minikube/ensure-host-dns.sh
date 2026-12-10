#!/bin/bash
# Makes host.minikube.internal resolvable from pods. tms-api reaches tms_provider on
# the host through that name (RESOURCES_ENDPOINT in deploy/dev.env.sample). minikube writes it to the
# node's /etc/hosts and normally also adds a `hosts` block to the CoreDNS Corefile,
# but some starts (seen with minikube v1.39.0) skip the CoreDNS step, and then pods
# get NXDOMAIN. This adds the block when it's missing. Safe to re-run.

set -euo pipefail

PROFILE="${MINIKUBE_PROFILE:-$(kubectl config current-context)}"

# Right after `minikube start`, CoreDNS may not be up yet.
kubectl -n kube-system rollout status deployment/coredns --timeout=120s

corefile="$(kubectl -n kube-system get configmap coredns -o jsonpath='{.data.Corefile}')"
if grep -q 'host\.minikube\.internal' <<<"$corefile"; then
  exit 0
fi

# `minikube ssh` output ends lines with \r\n.
host_ip="$(minikube -p "$PROFILE" ssh -- cat /etc/hosts | tr -d '\r' |
  awk '$2 == "host.minikube.internal" { print $1; exit }')"
if [[ -z "$host_ip" ]]; then
  echo "error: host.minikube.internal isn't in the $PROFILE node's /etc/hosts" >&2
  exit 1
fi

echo "Adding host.minikube.internal ($host_ip) to the CoreDNS Corefile"

tmp="$(mktemp)"
trap 'rm -f "$tmp"' EXIT
# Insert the hosts block just before the `forward` line, at the same indentation.
awk -v ip="$host_ip" '
  /^[[:space:]]*forward[[:space:]]+\./ && !done {
    match($0, /^[[:space:]]*/); ind = substr($0, 1, RLENGTH)
    print ind "hosts {"
    print ind "   " ip " host.minikube.internal"
    print ind "   fallthrough"
    print ind "}"
    done = 1
  }
  { print }
  END { if (!done) exit 1 }
' <<<"$corefile" >"$tmp" || {
  echo "error: no forward line in the CoreDNS Corefile to put the hosts block before" >&2
  exit 1
}

kubectl -n kube-system create configmap coredns --from-file=Corefile="$tmp" \
  --dry-run=client -o yaml | kubectl replace -f -
kubectl -n kube-system rollout restart deployment/coredns
kubectl -n kube-system rollout status deployment/coredns --timeout=120s
