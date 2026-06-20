import { ScanSearch } from "lucide-react";

export default function GradCamViewer({ result }) {
  if (!result?.gradcam_png_base64) return null;

  return (
    <section className="dashboard-card gradcam-card">
      <div className="section-heading">
        <div className="section-icon"><ScanSearch size={18} /></div>
        <div>
          <h2>Grad-CAM output</h2>
          <p>Highlighted regions contributing to the top model score.</p>
        </div>
      </div>

      <img
        className="gradcam-image"
        src={`data:image/png;base64,${result.gradcam_png_base64}`}
        alt="Grad-CAM heatmap overlay"
      />

      <p className="mini-disclaimer">
        Grad-CAM is explanatory support only and does not prove clinical correctness.
      </p>
    </section>
  );
}
