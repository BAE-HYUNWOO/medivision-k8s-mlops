# Kubernetes Deployment Guide

## Prerequisites

- Docker Desktop with Kubernetes enabled
- PowerShell
- `kubectl`
- Optional: Helm

## Build local images

```powershell
docker build -t medivision-backend:latest -f .\docker\Dockerfile.backend .
docker build -t medivision-frontend:latest -f .\docker\Dockerfile.frontend .\frontend
docker build -t medivision-model:latest -f .\docker\Dockerfile.model .
```

## Deploy portfolio manifests

```powershell
kubectl apply -f .\k8s\portfolio\00-namespace.yaml
kubectl apply -f .\k8s\portfolio\10-configmap.yaml
kubectl apply -f .\k8s\portfolio\20-model-api.yaml
kubectl apply -f .\k8s\portfolio\30-backend.yaml
kubectl apply -f .\k8s\portfolio\40-frontend.yaml
kubectl get all -n medivision
```

## Port-forward

Run these in two separate PowerShell windows:

```powershell
kubectl port-forward svc/backend-service 8000:8000 -n medivision
```

```powershell
kubectl port-forward svc/frontend-service 3000:80 -n medivision
```

Open:

```text
http://localhost:3000
http://localhost:8000/docs
```

## Troubleshooting

```powershell
kubectl get pods -n medivision
kubectl describe pod -n medivision <pod-name>
kubectl logs deployment/backend -n medivision --tail=100
kubectl logs deployment/model-api -n medivision --tail=100
```

If images are not found, confirm:

```powershell
docker images | findstr medivision
```
