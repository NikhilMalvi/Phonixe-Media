import { useState } from "react";

const CUBE_TERMS = [
  {
    id: "launch",
    chip: "Launch",
    value: "14–28d",
    label: "Live Sprint",
    rotX: -18,
    rotY: 28,
  },
  {
    id: "founder",
    chip: "Time",
    value: "90m / mo",
    label: "Founder Input",
    rotX: -18,
    rotY: -62,
  },
  {
    id: "ownership",
    chip: "Assets",
    value: "100%",
    label: "Client Owned",
    rotX: -18,
    rotY: -152,
  },
  {
    id: "roster",
    chip: "Cap",
    value: "10 Max",
    label: "Active Brands",
    rotX: -18,
    rotY: 118,
  },
];

/**
 * Interactive 6-face CSS 3D glass & brass isometric cube driven synchronously
 * by page scroll (--faq-scroll-deg) and direct term face selection.
 */
export function RetainerCube3D() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [spinBump, setSpinBump] = useState(0);

  const activeTerm = CUBE_TERMS[selectedIdx];
  const targetRotX = activeTerm.rotX;
  const targetRotY = activeTerm.rotY + spinBump * 360;

  return (
    <div className="retainer-cube-wrap">
      <div
        className="retainer-cube-stage"
        style={{
          "--cube-rx": `${targetRotX}deg`,
          "--cube-ry": `${targetRotY}deg`,
        }}
        onClick={() => {
          setSelectedIdx((prev) => (prev + 1) % CUBE_TERMS.length);
          setSpinBump((prev) => prev + 1);
        }}
        role="button"
        tabIndex={0}
        aria-label={`Inspect retainer term ${activeTerm.value} ${activeTerm.label}. Click to rotate cube.`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setSelectedIdx((prev) => (prev + 1) % CUBE_TERMS.length);
          }
        }}
      >
        <div className="retainer-cube-aura" aria-hidden="true" />
        <div className="retainer-cube-scroll-rig">
          <div className="retainer-cube-body">
            <div className="cube-face cube-face--front">
              <span className="cube-face-val">{CUBE_TERMS[0].value}</span>
              <span className="cube-face-lbl">{CUBE_TERMS[0].label}</span>
            </div>
            <div className="cube-face cube-face--right">
              <span className="cube-face-val">{CUBE_TERMS[1].value}</span>
              <span className="cube-face-lbl">{CUBE_TERMS[1].label}</span>
            </div>
            <div className="cube-face cube-face--back">
              <span className="cube-face-val">{CUBE_TERMS[2].value}</span>
              <span className="cube-face-lbl">{CUBE_TERMS[2].label}</span>
            </div>
            <div className="cube-face cube-face--left">
              <span className="cube-face-val">{CUBE_TERMS[3].value}</span>
              <span className="cube-face-lbl">{CUBE_TERMS[3].label}</span>
            </div>
            <div className="cube-face cube-face--top">
              <span className="cube-face-seal">PM · 26</span>
            </div>
            <div className="cube-face cube-face--bottom">
              <span className="cube-face-seal">SYS · 3D</span>
            </div>
          </div>
        </div>
      </div>

      <div className="retainer-cube-controls" role="group" aria-label="Retainer term faces">
        {CUBE_TERMS.map((term, idx) => {
          const isActive = idx === selectedIdx;
          return (
            <button
              key={term.id}
              type="button"
              className={`cube-term-pill${isActive ? " is-active" : ""}`}
              aria-pressed={isActive}
              onClick={() => setSelectedIdx(idx)}
            >
              <span>{term.chip}</span>
            </button>
          );
        })}
      </div>

      <p className="retainer-cube-caption">
        <strong>{activeTerm.value}</strong> · {activeTerm.label}
      </p>
    </div>
  );
}
