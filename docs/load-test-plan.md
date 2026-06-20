# Load Test Plan

The purpose is to show research-style evaluation, not just deployment.

## Question

How does model-serving latency change under different Kubernetes replica settings?

## Basic test

Run backend port-forward first:

```powershell
kubectl port-forward svc/backend-service 8000:8000 -n medivision
```

Install Locust:

```powershell
pip install locust
```

Run:

```powershell
locust -f .\loadtest\locustfile.py --headless -u 8 -r 2 -t 1m --host http://localhost:8000 --csv reports\medivision-loadtest
```

## Suggested experiment table

| Setting | Backend replicas | Model replicas | Users | Avg latency | P95 latency | Requests/sec |
|---|---:|---:|---:|---:|---:|---:|
| Baseline | 1 | 1 | 8 | TBD | TBD | TBD |
| More gateway replicas | 2 | 1 | 8 | TBD | TBD | TBD |
| More model replicas | 1 | 2 | 8 | TBD | TBD | TBD |

## Scale manually

```powershell
kubectl scale deployment backend --replicas=2 -n medivision
kubectl scale deployment model-api --replicas=2 -n medivision
kubectl get pods -n medivision
```

## Optional HPA

If metrics-server is installed:

```powershell
kubectl apply -f .\k8s\portfolio\optional\hpa.yaml
kubectl get hpa -n medivision
```
