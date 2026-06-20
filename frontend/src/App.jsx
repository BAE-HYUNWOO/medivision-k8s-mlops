import { useEffect, useState } from "react";
import { Activity, BarChart3, Database, ShieldAlert } from "lucide-react";
import { DEMO_MODE, predictImageWithGradCam } from "./api/predictApi";
import DisclaimerBox from "./components/DisclaimerBox.jsx";
import ImageUploader from "./components/ImageUploader.jsx";
import PredictionCard from "./components/PredictionCard.jsx";
import GradCamViewer from "./components/GradCamViewer.jsx";

const MODEL_INFO = [
  { label: "Train", value: "15,000" },
  { label: "Valid", value: "202" },
  { label: "Labels", value: "14" },
  { label: "Model", value: "EffNet-B0" },
  { label: "Input", value: "320px" },
  { label: "AUROC", value: "0.836" },
  { label: "Mean AP", value: "0.523" },
  { label: "Epoch", value: "4/5" },
];

const LABEL_INFO = [
  { label: "No Finding", train: "3,250", auc: "0.823" },
  { label: "Enlarged Cardio", train: "961", auc: "0.660" },
  { label: "Cardiomegaly", train: "2,230", auc: "0.791" },
  { label: "Lung Opacity", train: "7,072", auc: "0.899" },
  { label: "Lung Lesion", train: "770", auc: "0.697" },
  { label: "Edema", train: "4,194", auc: "0.895" },
  { label: "Consolidation", train: "1,464", auc: "0.867" },
  { label: "Pneumonia", train: "994", auc: "0.818" },
  { label: "Atelectasis", train: "3,032", auc: "0.856" },
  { label: "Pneumothorax", train: "1,584", auc: "0.826" },
  { label: "Pleural Eff.", train: "5,918", auc: "0.883" },
  { label: "Pleural Other", train: "413", auc: "0.955*" },
  { label: "Fracture", train: "710", auc: "N/A" },
  { label: "Support Dev.", train: "9,557", auc: "0.896" },
];

export default function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(selectedFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [selectedFile]);

  async function runPrediction() {
    if (!selectedFile) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await predictImageWithGradCam(selectedFile);
      setResult(data);
    } catch (err) {
      setError(err.message || "Prediction failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app-shell">
      <section className="top-panel">
        <div className="hero-copy">
          <div className="hero-badge">
            <Activity size={18} />
            Research-grade medical AI demo
          </div>
          <h1>MediVision Quality Lab</h1>
          <p>
            CheXpert multi-label chest X-ray classification with Grad-CAM visual explanation.
            Built as a research prototype for model interpretation and deployment demonstration.
          </p>
          <div className="hero-note">
            <ShieldAlert size={16} />
            Not validated for diagnosis, treatment, triage, or medical decision-making.
          </div>
        </div>

        <aside className="summary-panel" aria-label="Model training summary">
          <div className="summary-topline">
            <div className="summary-title">
              <BarChart3 size={18} />
              Model & label summary
            </div>
            <div className="summary-source">
              <Database size={14} />
              CheXpert subset · frontal-only · uncertain→0
            </div>
          </div>

          <div className="summary-metrics">
            {MODEL_INFO.map((item) => (
              <div className="summary-metric" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>

          <div className="label-summary-heading">
            <span>Per-label training positives / AUROC</span>
            <small>* low validation support; interpret carefully</small>
          </div>
          <div className="label-summary-grid">
            {LABEL_INFO.map((item) => (
              <div className="label-summary-item" key={item.label}>
                <span>{item.label}</span>
                <div>
                  <strong>{item.train}</strong>
                  <em>{item.auc}</em>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <DisclaimerBox />

      {DEMO_MODE && (
        <section className="error-box" style={{ borderColor: "#f59e0b", background: "#fffbeb" }}>
          <strong>Public frontend demo mode</strong>
          <pre>Vercel deployment returns mock inference results. Full PyTorch inference is available in the local Kubernetes deployment.</pre>
        </section>
      )}

      <section className={`diagnosis-board ${result ? "has-result" : "waiting-result"}`}>
        <ImageUploader
          selectedFile={selectedFile}
          previewUrl={previewUrl}
          onFileChange={setSelectedFile}
          onRun={runPrediction}
          loading={loading}
        />

        <GradCamViewer result={result} />
        <PredictionCard result={result} />
      </section>

      {error && (
        <section className="error-box">
          <strong>Prediction failed</strong>
          <pre>{error}</pre>
        </section>
      )}
    </main>
  );
}
