#!/usr/bin/env bash
# ==============================================================================
# ProCV: Free Tier K3s / Lightweight Kubernetes Cluster Setup Script
# ==============================================================================
set -euo pipefail

echo "=========================================================="
echo "🚀 Initializing Free Lightweight K3s Kubernetes Cluster"
echo "=========================================================="

# 1. Install K3s with embedded containerd and Traefik disabled (to use Istio/Envoy)
if ! command -v k3s &> /dev/null; then
  echo "[1/4] Installing K3s lightweight engine..."
  curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC="--disable=traefik --write-kubeconfig-mode=644" sh -
else
  echo "[1/4] K3s is already installed."
fi

# 2. Export Kubeconfig
export KUBECONFIG=/etc/rancher/k3s/k3s.yaml
mkdir -p ~/.kube
cp /etc/rancher/k3s/k3s.yaml ~/.kube/config
chmod 600 ~/.kube/config

# 3. Create Namespaces
echo "[2/4] Creating namespaces for ProCV & Istio..."
kubectl create namespace procv-community --dry-run=client -o yaml | kubectl apply -f -
kubectl create namespace istio-system --dry-run=client -o yaml | kubectl apply -f -

# 4. Enable Istio sidecar injection
kubectl label namespace procv-community istio-injection=enabled --overwrite

# 5. Apply RBAC and Deployments
echo "[3/4] Applying RBAC and Microservices..."
kubectl apply -f rbac.yaml -n procv-community
kubectl apply -f deployment.yaml -n procv-community
kubectl apply -f api-gateway-envoy.yaml -n procv-community
kubectl apply -f istio-gateway.yaml -n procv-community

echo "[4/4] Verifying cluster pods..."
kubectl get pods -n procv-community

echo "=========================================================="
echo "✅ ProCV Free Kubernetes Cluster Ready & Operating!"
echo "=========================================================="
