import { ArrowRight } from "lucide-react";
import { PROOF_BRANDS, RESULTS_METRICS } from "../data/agencyData";
import { Phoenix3DStage } from "./Phoenix3DStage";

export function HomeSection({ theme = "dark", onNavigate }) {
  return (
    <section id="home" className="hero-section">
      {/* Edge-blended architectural darkroom studio scene */}
      <div className="hero-studio-backdrop" aria-hidden="true">
        <img
          src="/assets/hero-studio-scene.jpg"
          alt=""
          className="hero-studio-image"
          width={1920}
          height={1080}
          fetchPriority="high"
        />
      </div>

      {/* 1.1 Hero Fold — Calm Left Copy + Integrated Studio 3D Stage */}
      <div className="container hero-fold">
        <div className="hero-grid">
          <div className="hero-content">
            <p className="hero-eyebrow">
              Mumbai &amp; Bengaluru · Accepting Q1 retainers
            </p>

            <h1 className="hero-title" data-reveal-headline>
              Content systems and Meta scale for modern consumer brands
            </h1>

            <p className="hero-subtitle" data-reveal>
              Editorial short-form production, founder positioning, and paid
              acquisition operated under one senior desk.
            </p>

            <div className="hero-actions" data-reveal>
              <a
                href="#contact"
                className="btn btn--primary"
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
      </div>

      {/* 1.2 Partner Roster */}
      <div className="proof-strip" id="proof-band">
        <div className="container proof-inner">
          <p className="proof-caption">
            Selected consumer and executive partners across India and UK markets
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

      {/* 1.3 Measured Performance Ledger */}
      <div className="results-band" id="results-band">
        <div className="container">
          <div className="section-head-split">
            <div>
              <p className="eyebrow">Measured performance</p>
              <h2 className="section-heading" data-reveal-headline>
                Organic reach paired with paid efficiency
              </h2>
            </div>
            <p className="section-intro" data-reveal>
              Verified delivery across multi-quarter consumer and executive
              growth retainers
            </p>
          </div>

          <div className="results-ledger" data-reveal data-reveal-stagger>
            {RESULTS_METRICS.map((metric, idx) => (
              <article key={metric.label} className="result-column">
                <p
                  className={`result-figure${
                    idx === 1 ? " result-figure--accent" : ""
                  }`}
                  data-counter-target={metric.target}
                  data-counter-suffix={metric.suffix}
                  data-counter-decimals={metric.decimals}
                >
                  {metric.figure}
                </p>

                <div>
                  <h3 className="result-label">{metric.label}</h3>
                  <p className="result-context">{metric.context}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
