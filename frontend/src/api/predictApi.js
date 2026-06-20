const DEMO_MODE = String(import.meta.env.VITE_DEMO_MODE || "").toLowerCase() === "true";

function defaultApiBaseUrl() {
  if (typeof window === "undefined") return "http://localhost:8000";

  const { hostname, port } = window.location;

  // Local Kubernetes port-forward/dev mode:
  // frontend on localhost:3000, Docker Desktop NodePort 31046, or Vite 5173;
  // backend forwarded to localhost:8000.
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    if (port === "3000" || port === "5173" || port === "31046") {
      return "http://localhost:8000";
    }
  }

  // Ingress mode: use same host and let Kubernetes Ingress route /api to backend.
  return "";
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || defaultApiBaseUrl();

const MOCK_RESULT = {
  predicted_index: 8,
  predicted_label: "Atelectasis",
  confidence: 0.724,
  probabilities: {
    "No Finding": 0.093,
    "Enlarged Cardiomediastinum": 0.118,
    "Cardiomegaly": 0.214,
    "Lung Opacity": 0.648,
    "Lung Lesion": 0.084,
    "Edema": 0.157,
    "Consolidation": 0.281,
    "Pneumonia": 0.081,
    "Atelectasis": 0.724,
    "Pneumothorax": 0.039,
    "Pleural Effusion": 0.492,
    "Pleural Other": 0.027,
    "Fracture": 0.044,
    "Support Devices": 0.332
  },
  positive_labels: ["Atelectasis", "Lung Opacity"],
  task_type: "multilabel",
  disclaimer: "Public Vercel demo uses mock inference results. Full model inference runs in the local Kubernetes deployment.",
  demo_mode: true
};

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function mockPrediction() {
  await delay(650);
  return { ...MOCK_RESULT };
}

async function postImage(endpoint, file) {
  if (DEMO_MODE) return mockPrediction();

  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed with status ${response.status}`);
  }

  return response.json();
}

export function predictImage(file) {
  return postImage("/api/predict", file);
}

export function predictImageWithGradCam(file) {
  return postImage("/api/predict-with-gradcam", file);
}

export { API_BASE_URL, DEMO_MODE };
