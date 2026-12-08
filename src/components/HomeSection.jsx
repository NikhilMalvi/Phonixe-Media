import { ArrowRight } from "lucide-react";
import {
  HERO_CAPABILITIES,
  PROOF_BRANDS,
  RESULTS_METRICS,
} from "../data/agencyData";
import { Phoenix3DStage } from "./Phoenix3DStage";
import { TiltSurface } from "./TiltSurface";

const RESULT_TAGS = ["Organic", "Efficiency", "Pipeline", "Retention"];

export function HomeSection({ theme = "dark", onNavigate }) {
  return (
    <section id="home" className="hero-section">
      {/* 1.1 Hero Fold — Scoped 3D Architectural Stage + Typography */}
      <div className="container hero-fold">
        <div className="hero-grid">
          <div className="hero-content">
            <p className="live-status-line">
              <span className="status-gem" aria-hidden="true" />
              <span className="meta-tag meta-tag--accent">00</span>
              <span>Accepting new brand mandates</span>
            </p>

            <h1 className="hero-title" data-reveal-headline>
              Build a brand they{" "}
              <span className="display-highlight">can&apos;t scroll past</span>
            </h1>

            <p className="hero-subtitle" data-reveal>
              Editorial content engines, founder authority systems, and paid
              Meta acquisition designed under one senior roof.
            </p>

            <div className="hero-actions" data-reveal>
              <a
                href="#contact"
                className="btn btn--accent"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("contact");
                }}
              >
                <span>Book a strategy call</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>

              <a
                href="#work"
                className="link-arrow"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("work");
                }}
              >
                <span>Explore selected work</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          <Phoenix3DStage theme={theme} />
        </div>

        <ul className="hero-capability-bar" aria-label="Core studio services">
          {HERO_CAPABILITIES.map((cap, idx) => (
            <li key={cap} className="hero-capability-item hero-capability-pill">
              <span className="meta-tag meta-tag--accent">0{idx + 1}</span>
              <span>{cap}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 1.2 Partner Roster */}
      <div className="proof-strip" id="proof-band">
        <div className="container proof-inner">
          <p className="proof-caption">
            Trusted by founders and consumer brands across India and global
            markets
          </p>
          <ul className="proof-wordmarks" aria-label="Selected client partners">
            {PROOF_BRANDS.map((brand) => (
              <li key={brand} className="proof-wordmark-chip">
                {brand}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 1.3 Performance Ledger */}
      <div className="results-band" id="results-band">
        <div className="container">
          <div className="section-head-split">
            <div>
              <p className="eyebrow">Measured performance</p>
              <h2 className="section-heading" data-reveal-headline>
                Built to compound organic reach and paid efficiency
              </h2>
            </div>
            <p className="section-intro" data-reveal>
              Verified delivery across multi-quarter consumer and executive
              growth retainers.
            </p>
          </div>

          <div className="results-grid" data-reveal data-reveal-stagger>
            {RESULTS_METRICS.map((metric, idx) => {
              const tag = RESULT_TAGS[idx % RESULT_TAGS.length];
              return (
                <TiltSurface
                  as="article"
                  key={metric.label}
                  className="result-card premium-container"
                  maxTilt={3.5}
                >
                  <div className="result-card-top depth-z-1">
                    <span className="meta-tag meta-tag--accent">{tag}</span>
                    <span className="meta-tag">0{idx + 1}</span>
                  </div>

                  <p
                    className={`result-figure${
                      idx === 1
                        ? " result-figure--accent"
                        : idx === 3
                          ? " result-figure--patina"
                          : ""
                    } depth-z-2`}
                    data-counter-target={metric.target}
                    data-counter-suffix={metric.suffix}
                    data-counter-decimals={metric.decimals}
                  >
                    {metric.figure}
                  </p>

                  <div className="depth-z-1">
                    <h3 className="result-label">{metric.label}</h3>
                    <p className="result-context">{metric.context}</p>
                  </div>
                </TiltSurface>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
