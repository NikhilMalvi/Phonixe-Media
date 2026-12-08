import { DisciplinePrism3D } from "./DisciplinePrism3D";
import { TiltSurface } from "./TiltSurface";

const BARS_BY_SERVICE = {
  "social-media-management": {
    rows: [
      { label: "3s hook hold", value: "64%", width: "64%", tone: "accent" },
      { label: "Reel completion", value: "48%", width: "48%", tone: "neutral" },
      { label: "Save / reach ratio", value: "9.2%", width: "76%", tone: "patina" },
    ],
  },
  "content-strategy": {
    rows: [
      { label: "Discovery pillar", value: "40%", width: "80%", tone: "accent" },
      { label: "Conviction pillar", value: "40%", width: "80%", tone: "neutral" },
      { label: "Proof pillar", value: "20%", width: "40%", tone: "patina" },
    ],
  },
  "personal-branding": {
    rows: [
      { label: "LinkedIn reach", value: "72%", width: "72%", tone: "accent" },
      { label: "Operator saves", value: "5.2%", width: "58%", tone: "neutral" },
      { label: "Inbound demo share", value: "46", width: "84%", tone: "patina" },
    ],
  },
  "meta-ads": {
    rows: [
      { label: "Prospecting ROAS", value: "4.4x", width: "88%", tone: "accent" },
      { label: "Retargeting MER", value: "5.8x", width: "92%", tone: "patina" },
      { label: "CPA compression", value: "-31%", width: "62%", tone: "neutral" },
    ],
  },
};

export function ServicePreviewVisual({ theme = "dark", service }) {
  const cfg =
    BARS_BY_SERVICE[service.id] || BARS_BY_SERVICE["social-media-management"];

  return (
    <TiltSurface
      as="div"
      className="service-artifact-stage"
      maxTilt={2.2}
      hoverScale={1.004}
    >
      <div className="artifact-header depth-z-1">
        <span className="meta-tag meta-tag--accent">
          {service.code} · {service.name}
        </span>
        <span className="meta-tag">{service.cadence}</span>
      </div>

      <div className="artifact-split">
        <div className="depth-z-1">
          <div className="artifact-metrics-row">
            {service.previewStats.map((stat) => (
              <div key={stat.label} className="artifact-stat-box">
                <p className="artifact-stat-val">{stat.value}</p>
                <p className="artifact-stat-lbl">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="artifact-diagram-box">
            <div className="artifact-bars">
              {cfg.rows.map((row) => (
                <div key={row.label} className="artifact-bar-row">
                  <span className="meta-tag">{row.label}</span>
                  <div className="artifact-bar-track" aria-hidden="true">
                    <div
                      className={`artifact-bar-fill${
                        row.tone === "accent"
                          ? " artifact-bar-fill--accent"
                          : row.tone === "patina"
                            ? " artifact-bar-fill--patina"
                            : ""
                      }`}
                      style={{ width: row.width }}
                    />
                  </div>
                  <span className="meta-tag" style={{ textAlign: "right" }}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="depth-z-2">
          <DisciplinePrism3D theme={theme} serviceId={service.id} />
        </div>
      </div>
    </TiltSurface>
  );
}
