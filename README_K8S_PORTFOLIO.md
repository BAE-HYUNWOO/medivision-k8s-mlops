# MediVision K8s MLOps Portfolio Upgrade

This upgrade turns MediVision Quality Lab from a local demo into a portfolio-ready Kubernetes/MLOps project.

## What this demonstrates

- Dockerized React frontend, FastAPI backend, and PyTorch model API
- Kubernetes Deployments and Services for a three-service ML inference system
- ConfigMap-based runtime configuration
- Health and readiness probes
- Optional Ingress for a single `medivision.local` endpoint
- Optional HorizontalPodAutoscaler manifests
- Helm chart packaging
- GitHub Actions workflow for publishing Docker images to GitHub Container Registry
- Load-test scaffold for latency and throughput evaluation

## Local quickstart

Place your model checkpoint at:

```text
models/chexpert_multilabel_best_model.pth
```

Then run:

```powershell
.\scripts\deploy-local-portfolio.ps1
```

Open two port-forward windows:

```powershell
kubectl port-forward svc/backend-service 8000:8000 -n medivision
kubectl port-forward svc/frontend-service 3000:80 -n medivision
```

Open:

```text
http://localhost:3000
http://localhost:8000/docs
```

## Portfolio evidence to capture

```powershell
kubectl get all -n medivision
kubectl describe deployment model-api -n medivision
kubectl logs deployment/backend -n medivision --tail=50
kubectl logs deployment/model-api -n medivision --tail=50
```

Recommended screenshots:

1. Web app running at `localhost:3000`
2. FastAPI docs at `localhost:8000/docs`
3. `kubectl get all -n medivision`
4. Prediction result with Grad-CAM
5. Optional load-test result CSV/plot

## Helm quickstart

```powershell
helm install medivision .\charts\medivision --namespace medivision --create-namespace
kubectl get all -n medivision
```

For local images, keep:

```yaml
imagePullPolicy: IfNotPresent
```

For GHCR images, set image repositories in `charts/medivision/values.yaml` or pass `--set` values.

## Ingress quickstart

Install an Ingress controller first, then apply:

```powershell
kubectl apply -f .\k8s\portfolio\50-ingress.yaml
```

Add this to your Windows hosts file as Administrator:

```text
127.0.0.1 medivision.local
```

Then open:

```text
http://medivision.local
```

## Research framing

This project is best presented as:

> A Kubernetes-based MLOps inference platform for chest X-ray multi-label classification, designed to demonstrate reproducible deployment, service separation, readiness checks, and load-testable model-serving behavior.

Avoid claiming it is a clinical system. It is a research and education prototype only.
