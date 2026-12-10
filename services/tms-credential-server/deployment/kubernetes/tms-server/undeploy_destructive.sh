#!/bin/bash
#
# Destructive uninstall of TMS DB and TMS server
#
echo "---------------------------------------------------"
echo " Uninstall of TMS Credential Server"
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

echo "======================================================================================="
echo "======= WARNING ======= WARNING ======= WARNING ======= WARNING ======= WARNING ======="
echo "======================================================================================="
echo "========================== THIS IS A DESTRUCTIVE OPERATION ============================"
echo "======================================================================================="
echo
read -rp "WARNING DESTRUCTIVE UNINSTALL! Enter Y to continue: " resp
case $resp in
  [yY]* ) echo "Continuing ... " ;;
  *) echo "Uninstall cancelled. Exiting ... " ; exit 1 ;;
esac
echo
echo "---------------------------------------------------"
echo " Removing kubernetes jobs"
echo "---------------------------------------------------"
echo
kubectl delete -f first-time-setup.yml 2>/dev/null
kubectl delete -f first-time-stage.yml 2>/dev/null
kubectl delete -f tms-server-sleep.yml 2>/dev/null
kubectl delete -f first-time-init-db.yml 2>/dev/null
kubectl delete -f tms-drop-db.yml 2>/dev/null
echo

if [ "${DO_DB}" == "true" ]; then
  echo "---------------------------------------------------"
  echo " Dropping the TMS database"
  echo "---------------------------------------------------"
  echo
  kubectl delete configmap tms-drop-db-configmap
  kubectl delete -f tms-drop-db.yml 2>/dev/null
  kubectl create configmap tms-drop-db-configmap --from-file tms-drop-db-sh
  kubectl apply -f tms-drop-db.yml
  kubectl wait --timeout=200s --for=condition=complete job/tms-drop-db
fi

echo
echo "---------------------------------------------------"
echo " Undeploying TMS server and removing PVC"
echo "---------------------------------------------------"
echo
kubectl delete -f deploy.yml
kubectl wait --for=delete deploy/tms-server
kubectl delete -f pvc.yml
