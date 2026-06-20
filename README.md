# MediVision Quality Lab — Local Kubernetes MLOps Portfolio

MediVision Quality Lab is a portfolio-oriented medical AI deployment project for chest X-ray multi-label inference.

The project intentionally separates two goals:

1. **Public Frontend Demo** — a Vercel-deployable React/Vite interface that can run in `VITE_DEMO_MODE=true` with mock inference results.
2. **Local Kubernetes MLOps Deployment** — a reproducible Docker Desktop Kubernetes setup with separate frontend, backend, and PyTorch model-serving services.

> Research prototype only. Not validated for diagnosis, treatment, triage, or clinical decision-making.

---

## Architecture

```text
MediVision Quality Lab
├── Public Frontend Demo
│   └── Vercel
│       └── React/Vite UI with demo-mode mock inference
│
├── Local Kubernetes MLOps
│   ├── frontend Deployment + Service
│   ├── backend Deployment + Service
│   ├── model-api Deployment + Service
│   ├── ConfigMap
│   ├── optional Ingress example
│   ├── optional HPA manifest
│   ├── Helm chart
│   └── monitoring/load-test docs
│
└── GitHub Portfolio
    ├── architecture documentation
    ├── screenshots
    ├── deploy scripts
    └── benchmark plan/results
```

Runtime request path in full local Kubernetes mode:

```text
Browser
  → frontend-service / frontend Pod
  → backend-service / backend Pod
  → model-service / model-api Pod
  → models/chexpert_multilabel_best_model.pth
```

---

## Files you must copy manually

This clean portfolio folder intentionally does **not** include heavy model/data artifacts.

Copy these from your existing project into this new folder:

```text
models/chexpert_multilabel_best_model.pth
```

Optional sample image for screenshots/testing:

```text
data/examples/test_xray.png
```

The `.pth` checkpoint should not be committed to GitHub. Keep it local or publish it separately through a release/object-storage/model-registry workflow.

---

## Local Kubernetes quick start

Prerequisites:

- Docker Desktop with Kubernetes enabled
- `kubectl`
- PowerShell
- Model checkpoint placed at `models/chexpert_multilabel_best_model.pth`

Run:

```powershell
cd "C:\Users\samsung-user\Desktop\medivision-k8s-mlops-portfolio"
Set-ExecutionPolicy -Scope Process Bypass
.\scripts\deploy-local-portfolio.ps1
```

Then start port forwarding:

```powershell
.\scripts\port-forward.ps1
```

Open:

```text
http://localhost:3000
http://localhost:8000/docs
```

Check cluster state:

```powershell
kubectl get all -n medivision
kubectl logs deployment/backend -n medivision --tail=50
kubectl logs deployment/model-api -n medivision --tail=50
```

---

## Helm deployment

The same application can be installed through Helm:

```powershell
helm upgrade --install medivision .\charts\medivision -n medivision --create-namespace
kubectl get all -n medivision
```

The Helm chart is included to demonstrate reproducible Kubernetes packaging, not only manual `kubectl apply` deployment.

---

## Vercel frontend demo

Deploy only the frontend to Vercel:

```text
Root Directory: frontend
Build Command: npm run build
Output Directory: dist
Environment Variable: VITE_DEMO_MODE=true
```

In Vercel demo mode, the UI returns mock prediction results. Full inference requires the local Kubernetes deployment.

---

## Portfolio evidence checklist

Recommended screenshots for GitHub/README:

- Vercel frontend demo page
- local `http://localhost:3000` running against Kubernetes backend
- `http://localhost:8000/docs`
- `kubectl get all -n medivision`
- `helm list -n medivision`
- load-test result table
- optional Grafana dashboard

---

## Repository hygiene

Do not commit:

```text
.venv/
frontend/node_modules/
models/*.pth
models/*.pt
models/*.onnx
data/raw/
```

Commit:

```text
backend/
frontend/
docker/
k8s/
charts/
scripts/
docs/
loadtest/
.github/workflows/
README.md
```
