#!/bin/bash
#
# TMS Server first time setup and start script
#
# NOTE: We have the wait timeouts set fairly high because we have seen on some k8s clusters it take a very long time
#       for pods to be created.
#
echo "---------------------------------------------------"
echo " Running first time setup and start for TMS Server"
echo "---------------------------------------------------"
echo

DO_DB=false

PrgName=$(basename "$0")
# Determine absolute path to location from which we are running and change to that directory.
RUN_DIR=$(pwd)
PRG_RELPATH=$(dirname "$0")
cd "$PRG_RELPATH"/. || exit
PRG_PATH=$(pwd)

if [ "$1" == "-DB" ]; then
  DO_DB=true
fi

if [ "${DO_DB}" == "true" ]; then
  echo "---------------------------------------------------"
  echo " Initializing the DB"
  echo "---------------------------------------------------"
  kubectl delete configmap tms-first-time-init-db-configmap 2>/dev/null
  kubectl delete -f first-time-init-db.yml 2>/dev/null
  kubectl create configmap tms-first-time-init-db-configmap --from-file first-time-init-db-sh
  kubectl apply -f first-time-init-db.yml
  kubectl wait --timeout=500s --for=condition=complete job/tms-first-time-init-db
fi

echo "---------------------------------------------------"
echo " Creating PVC"
echo "---------------------------------------------------"
kubectl apply -f pvc.yml

echo "---------------------------------------------------"
echo " Staging files in pvc"
echo "---------------------------------------------------"
kubectl delete -f first-time-stage.yml 2>/dev/null
kubectl apply -f first-time-stage.yml
kubectl wait --timeout=500s --for=condition=complete job/tms-first-time-stage

echo "---------------------------------------------------"
echo " Starting up server for the first time"
echo "---------------------------------------------------"
kubectl delete -f deploy.yml 2>/dev/null
kubectl apply -f deploy.yml
kubectl wait --timeout=500s --for=condition=available deploy/tms-server

echo "---------------------------------------------------"
echo " Setting up ingress network access"
echo "---------------------------------------------------"
kubectl apply -f tms-server-dev-ingress.yml