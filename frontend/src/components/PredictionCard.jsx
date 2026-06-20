import { ListChecks } from "lucide-react";

export default function PredictionCard({ result }) {
  if (!result) return null;

  const probabilityRows = Object.entries(result.probabilities || {}).sort((a, b) => b[1] - a[1]);
  const positiveLabels = result.positive_labels || [];
  const taskType = result.task_type || "multilabel";

  return (
    <section className="dashboard-card prediction-card">
      <div className="section-heading">
        <div className="section-icon"><ListChecks size={18} /></div>
        <div>
          <h2>Model findings</h2>
          <p>Multi-label scores for CheXpert observations.</p>
        </div>
      </div>

      <>
          <div className="prediction-main">
            <div>
              <span className="eyebrow">Top finding</span>
              <strong>{result.predicted_label}</strong>
            </div>
            <div>
              <span className="eyebrow">Model score</span>
              <strong>{Math.round(result.confidence * 1000) / 10}%</strong>
            </div>
          </div>

          <div className="positive-pills">
            {positiveLabels.length > 0 ? (
              positiveLabels.map((label) => <span key={label}>{label}</span>)
            ) : (
              <span>No label crossed the default threshold</span>
            )}
          </div>

          <div className="probability-list">
            {probabilityRows.map(([label, value]) => (
              <div className="probability-row" key={label}>
                <span>{label}</span>
                <div className="probability-bar-wrap">
                  <div className="probability-bar" style={{ width: `${Math.max(value * 100, 2)}%` }} />
                </div>
                <small>{Math.round(value * 1000) / 10}%</small>
              </div>
            ))}
          </div>

          <p className="mini-disclaimer">
            {taskType === "multilabel"
              ? "Several labels may be positive at the same time. Scores are not calibrated clinical probabilities."
              : "Single-label mode. Scores are not calibrated clinical probabilities."}
          </p>
      </>
    </section>
  );
}
