# Vercel frontend-only demo

Use Vercel for a public UI link, not for full PyTorch inference.

Recommended Vercel settings:

```text
Root Directory: frontend
Build Command: npm run build
Output Directory: dist
Environment Variable: VITE_DEMO_MODE=true
```

When `VITE_DEMO_MODE=true`, the frontend does not call the backend. It returns mock CheXpert-style prediction scores so that the interface can be shown publicly.

For full inference, run the local Kubernetes deployment and open `http://localhost:3000`.
