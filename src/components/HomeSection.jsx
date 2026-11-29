import { ArrowRight } from "lucide-react";
import {
  HERO_CAPABILITIES,
  PROOF_BRANDS,
  RESULTS_METRICS,
} from "../data/agencyData";

export function HomeSection({ onNavigate }) {
  return (
    <section id="home">
      {/* 1.1 Hero Fold (Clean Studio Alabaster + Extruded 3D Phoenix) */}
      <div className="container hero-fold">
        <div className="hero-grid">
          <div className="hero-content">
            <p className="live-status-line">
              <span className="live-dot" aria-hidden="true" />
              <span>THE STUDIO IS LIVE — ACCEPTING NEW BRANDS</span>
            </p>

            <h1 className="hero-title" data-reveal-headline>
              Build a brand they{" "}
              <em className="display-accent">can&apos;t scroll past</em>.
            </h1>

            <p className="hero-subtitle" data-reveal>
              Editorial content engines, founder authority systems, and paid
              Meta acquisition designed under one senior roof.
            </p>

            <div className="hero-actions" data-reveal>
              <a
                href="#contact"
                className="btn-pill btn-pill--dark btn-magnetic"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("contact");
                }}
              >
                <span>Book a Strategy Call</span>
                <span className="pill-dot" aria-hidden="true" />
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
                <ArrowRight size={16} strokeWidth={1.25} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right studio space framing the 3D Gold Phoenix sculpture */}
          <div className="hero-sculpture-stage" aria-hidden="true" />
        </div>

        <ul className="hero-capability-bar" aria-label="Core studio services">
          {HERO_CAPABILITIES.map((cap) => (
            <li key={cap} className="hero-capability-item">
              {cap}
            </li>
          ))}
        </ul>
      </div>

      {/* 1.2 Proof Strip */}
      <div className="proof-strip" id="proof-band">
        <div className="container proof-inner">
          <p className="proof-caption">
            Trusted by founders &amp; consumer brands across India &amp; global
            markets
          </p>
          <ul className="proof-wordmarks" aria-label="Selected client partners">
            {PROOF_BRANDS.map((brand) => (
              <li key={brand}>{brand}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* 1.3 Results Dark Obsidian Band */}
      <div className="results-band section-dark" id="results-band">
        <div className="container">
          <div className="results-header">
            <p className="mono-eyebrow mono-eyebrow--gold">
              MEASURED PERFORMANCE
            </p>
            <h2
              className="section-heading section-heading--light"
              data-reveal-headline
            >
              Built to compound organic reach and{" "}
              <em className="display-accent">paid efficiency</em>
            </h2>
          </div>

          <div className="results-grid" data-reveal>
            {RESULTS_METRICS.map((metric) => (
              <article key={metric.label} className="result-cell">
                <p
                  className="result-figure"
                  data-counter-target={metric.target}
                  data-counter-suffix={metric.suffix}
                  data-counter-decimals={metric.decimals}
                >
                  {metric.figure}
                </p>
                <h3 className="result-label">{metric.label}</h3>
                <p className="result-context">{metric.context}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
