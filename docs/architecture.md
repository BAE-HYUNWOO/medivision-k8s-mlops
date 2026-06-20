# Architecture

## System overview

```mermaid
flowchart LR
  U[Browser] --> F[React / Vite frontend]
  F -->|POST /api/predict| B[FastAPI backend gateway]
  B -->|proxy request| M[FastAPI model API]
  M --> P[PyTorch CheXpert checkpoint]
  M --> G[Grad-CAM explanation]
```

## Kubernetes view

```mermaid
flowchart TB
  subgraph K8s[Namespace: medivision]
    FE[frontend Deployment] --> FES[frontend-service]
    BE[backend Deployment] --> BES[backend-service]
    ME[model-api Deployment] --> MES[model-service]
    CM[medivision-config ConfigMap]
    CM --> BE
    CM --> ME
    BES --> MES
  end
  User[Browser] --> FES
  User -->|port-forward / ingress| BES
```

## Key design choices

- The frontend is static and served by Nginx.
- The backend acts as an API gateway.
- The model API is isolated from the gateway so model-serving resources can be scaled independently.
- `ConfigMap` holds runtime configuration such as model path and model service URL.
- Readiness and liveness probes make pod status visible to Kubernetes.
- The model file is intentionally ignored by Git and should be supplied locally, via a release artifact, or object storage.
