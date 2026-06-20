$ErrorActionPreference = "Stop"

$RepoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $RepoRoot

Write-Host "[1/5] Building local Docker images..." -ForegroundColor Cyan
docker build -t medivision-backend:latest -f .\docker\Dockerfile.backend .
docker build -t medivision-frontend:latest -f .\docker\Dockerfile.frontend .\frontend
docker build -t medivision-model:latest -f .\docker\Dockerfile.model .

Write-Host "[2/5] Applying portfolio Kubernetes manifests..." -ForegroundColor Cyan
kubectl apply -f .\k8s\portfolio\00-namespace.yaml
kubectl apply -f .\k8s\portfolio\10-configmap.yaml
kubectl apply -f .\k8s\portfolio\20-model-api.yaml
kubectl apply -f .\k8s\portfolio\30-backend.yaml
kubectl apply -f .\k8s\portfolio\40-frontend.yaml

Write-Host "[3/5] Waiting for rollouts..." -ForegroundColor Cyan
kubectl rollout status deployment/model-api -n medivision --timeout=300s
kubectl rollout status deployment/backend -n medivision --timeout=300s
kubectl rollout status deployment/frontend -n medivision --timeout=300s

Write-Host "[4/5] Current resources:" -ForegroundColor Cyan
kubectl get all -n medivision

Write-Host "[5/5] Run port-forwarding in two PowerShell windows:" -ForegroundColor Green
Write-Host "  kubectl port-forward svc/backend-service 8000:8000 -n medivision"
Write-Host "  kubectl port-forward svc/frontend-service 3000:80 -n medivision"
Write-Host "Open: http://localhost:3000"
