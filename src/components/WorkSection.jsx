import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "../data/agencyData";
import { WorkArtboard } from "./WorkArtboard";

gsap.registerPlugin(ScrollTrigger);

export function WorkSection({ onOpenCase, onNavigate }) {
  const pinRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const stRef = useRef(null);

  const [progress, setProgress] = useState(0);
  const activeStep = Math.min(
    CASE_STUDIES.length,
    Math.floor(progress * CASE_STUDIES.length) + 1
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return undefined;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 901px)", () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      const pinEl = pinRef.current;
      if (!track || !viewport || !pinEl) return undefined;

      const getScrollDistance = () =>
        Math.max(0, track.scrollWidth - viewport.clientWidth);

      const tween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: pinEl,
          pin: true,
          anticipatePin: 1,
          scrub: 0.85,
          invalidateOnRefresh: true,
          refreshPriority: 2,
          start: "top top",
          end: () => `+=${Math.max(480, getScrollDistance())}`,
          onUpdate: (self) => {
            setProgress(self.progress);
          },
        },
      });

      stRef.current = tween.scrollTrigger;

      return () => {
        stRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  const handleViewportScroll = () => {
    const vp = viewportRef.current;
    if (!vp || stRef.current) return;
    const max = vp.scrollWidth - vp.clientWidth;
    if (max > 0) {
      setProgress(vp.scrollLeft / max);
    }
  };

  const handleStep = (direction) => {
    const st = stRef.current;
    if (st) {
      const targetProgress = Math.max(
        0,
        Math.min(1, progress + direction * (1 / CASE_STUDIES.length))
      );
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: "smooth" });
      return;
    }

    const vp = viewportRef.current;
    if (vp) {
      vp.scrollBy({
        left: direction * Math.min(vp.clientWidth * 0.85, 420),
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="work" className="work-pin-section">
      <div className="work-pin-stage" ref={pinRef}>
        <div className="container">
          <div className="work-header-row">
            <div>
              <p className="mono-eyebrow">01 / WORK</p>
              <h2 className="section-heading" data-reveal-headline>
                Selected <em className="display-accent">Work</em>
              </h2>
            </div>

            <div className="work-controls-col">
              <p className="section-intro">
                Four client mandates across skincare, fintech leadership,
                apparel, and boutique hospitality. Scroll sideways or select any
                card to inspect the full case study.
              </p>
              <div className="work-nav-bar">
                <span className="mono-tag">
                  0{activeStep} / 0{CASE_STUDIES.length} · HORIZONTAL ARCHIVE
                </span>
                <div className="work-nav-buttons">
                  <button
                    type="button"
                    className="icon-btn icon-btn--bordered"
                    aria-label="Scroll previous work card"
                    onClick={() => handleStep(-1)}
                  >
                    <ArrowLeft size={16} strokeWidth={1.25} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-btn icon-btn--bordered"
                    aria-label="Scroll next work card"
                    onClick={() => handleStep(1)}
                  >
                    <ArrowRight size={16} strokeWidth={1.25} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div
            className="work-track-viewport"
            ref={viewportRef}
            onScroll={handleViewportScroll}
          >
            <div className="work-track" ref={trackRef}>
              {CASE_STUDIES.map((study) => (
                <article key={study.id} className="work-card">
                  <button
                    type="button"
                    className="work-card-trigger"
                    aria-label={`View case study for ${study.client}`}
                    onClick={() => onOpenCase(study.id)}
                  >
                    <div className="work-visual">
                      <div className="work-visual-inner">
                        <WorkArtboard
                          visualMeta={study.visualMeta}
                          image={study.image}
                          imagePosition={study.imagePosition}
                        />
                      </div>
                    </div>
                    <div className="work-card-body">
                      <div>
                        <div className="work-card-meta">
                          <span className="mono-tag accent-gold-ink">
                            {study.code}
                          </span>
                          <span className="mono-tag">{study.serviceFocus}</span>
                        </div>
                        <h3 className="work-card-title">{study.client}</h3>
                        <p className="work-card-industry">{study.industry}</p>
                      </div>
                      <div className="work-card-outcome">
                        <span>{study.outcomeShort}</span>
                        <span className="work-card-cta">
                          Case Study
                          <ArrowUpRight
                            size={14}
                            strokeWidth={1.25}
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              ))}

              {/* Trailing Editorial End Card */}
              <aside className="work-end-card">
                <div>
                  <span className="mono-tag accent-gold-ink">
                    NEXT DISCIPLINE
                  </span>
                  <h3 className="work-end-title">
                    See how these mandates are structured.
                  </h3>
                  <p className="work-end-copy">
                    Review monthly deliverables across our four core growth
                    retainers or reserve a strategy call.
                  </p>
                </div>
                <div className="work-end-actions">
                  <a
                    href="#services"
                    className="btn-pill btn-pill--dark btn-pill--sm"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("services");
                    }}
                  >
                    <span>Explore Retainers</span>
                    <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </aside>
            </div>
          </div>

          <div className="work-progress-rail" aria-hidden="true">
            <div
              className="work-progress-fill"
              style={{
                transform: `scaleX(${Math.max(0.08, progress)})`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
