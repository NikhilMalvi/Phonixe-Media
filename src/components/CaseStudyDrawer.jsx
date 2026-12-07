import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";

export function CaseStudyDrawer({ study, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const [displayedStudy, setDisplayedStudy] = useState(study);

  if (study && study !== displayedStudy) {
    setDisplayedStudy(study);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (study && !dialog.open) {
      dialog.showModal();
    } else if (!study && dialog.open) {
      dialog.close();
    }
  }, [study]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="drawer-dialog surface-stone surface-stone--paper"
      id="case-drawer"
      aria-labelledby="drawer-client-name"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      {displayedStudy ? (
        <div className="drawer-panel">
          <div className="drawer-header">
            <div>
              <p className="meta-tag meta-tag--accent">
                {displayedStudy.code} · {displayedStudy.serviceFocus}
              </p>
              <h2 className="drawer-title" id="drawer-client-name">
                {displayedStudy.client}
              </h2>
              <p className="drawer-meta">
                {displayedStudy.industry} · {displayedStudy.period}
              </p>
            </div>
            <button
              type="button"
              className="icon-btn"
              aria-label="Close case study drawer"
              onClick={onClose}
            >
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="drawer-body">
            {displayedStudy.image ? (
              <div className="drawer-hero-media">
                <img
                  src={displayedStudy.image}
                  alt={displayedStudy.imageAlt}
                  style={{ objectPosition: displayedStudy.imagePosition }}
                  fetchPriority="low"
                  width={640}
                  height={360}
                />
              </div>
            ) : null}

            {displayedStudy.beforeAfter ? (
              <div className="drawer-before-after">
                <div className="drawer-ba-card">
                  <span className="meta-tag">
                    {displayedStudy.beforeAfter.beforeLabel}
                  </span>
                  <p className="drawer-ba-stat">
                    {displayedStudy.beforeAfter.beforeStat}
                  </p>
                  <p className="drawer-metric-lbl">
                    {displayedStudy.beforeAfter.beforeContext}
                  </p>
                </div>
                <div className="drawer-ba-card drawer-ba-card--after">
                  <span className="meta-tag meta-tag--accent">
                    {displayedStudy.beforeAfter.afterLabel}
                  </span>
                  <p className="drawer-ba-stat">
                    {displayedStudy.beforeAfter.afterStat}
                  </p>
                  <p className="drawer-metric-lbl">
                    {displayedStudy.beforeAfter.afterContext}
                  </p>
                </div>
              </div>
            ) : null}

            <div className="drawer-metrics-grid">
              {displayedStudy.metrics.map((metric) => (
                <div key={metric.label} className="drawer-metric-cell">
                  <p className="drawer-metric-val">{metric.value}</p>
                  <p className="drawer-metric-lbl">{metric.label}</p>
                </div>
              ))}
            </div>

            <div>
              <h3 className="drawer-section-heading">01 · Challenge</h3>
              <p className="body-copy">{displayedStudy.challenge}</p>
            </div>

            <div>
              <h3 className="drawer-section-heading">02 · Strategy</h3>
              <p className="body-copy">{displayedStudy.strategy}</p>
            </div>

            <div>
              <h3 className="drawer-section-heading">03 · Execution</h3>
              <ul className="drawer-list">
                {displayedStudy.execution.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="drawer-section-heading">04 · Measurable results</h3>
              <p className="body-copy">{displayedStudy.results}</p>
            </div>

            <div className="drawer-footer-cta">
              <span className="meta-tag">
                Ready to replicate this structure
              </span>
              <a
                href="#contact"
                className="btn btn--primary btn--sm"
                onClick={(e) => {
                  e.preventDefault();
                  onClose();
                  onNavigate("contact");
                }}
              >
                <span>Discuss similar mandate</span>
                <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
