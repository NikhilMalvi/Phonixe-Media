import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "../data/agencyData";
import { WorkArtboard } from "./WorkArtboard";
import { TiltSurface } from "./TiltSurface";

gsap.registerPlugin(ScrollTrigger);

const WORK_TONES = ["gold", "sapphire", "copper", "emerald"];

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

      const slots = Array.from(track.querySelectorAll(".work-card-slot"));

      const applyCoverflowDepth = () => {
        const vpRect = viewport.getBoundingClientRect();
        const vpCenter = vpRect.left + vpRect.width * 0.5;
        const maxDist = Math.max(vpRect.width * 0.72, 480);

        slots.forEach((slot) => {
          const rect = slot.getBoundingClientRect();
          const cardCenter = rect.left + rect.width * 0.5;
          const norm = Math.max(-1.15, Math.min(1.15, (cardCenter - vpCenter) / maxDist));
          const absNorm = Math.min(1, Math.abs(norm));
          const rotY = norm * -8.5;
          const tz = -absNorm * 42 + 12;
          const sc = 1 - absNorm * 0.045;

          slot.style.transform = `perspective(1200px) rotateY(${rotY.toFixed(
            2
          )}deg) translateZ(${tz.toFixed(1)}px) scale(${sc.toFixed(4)})`;

          const img = slot.querySelector(".artboard-photo-card img");
          if (img) {
            img.style.setProperty("--work-parallax-x", `${(-norm * 14).toFixed(1)}px`);
          }
        });
      };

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
            applyCoverflowDepth();
          },
          onRefresh: applyCoverflowDepth,
        },
      });

      applyCoverflowDepth();
      stRef.current = tween.scrollTrigger;

      return () => {
        stRef.current = null;
        slots.forEach((slot) => {
          slot.style.transform = "";
          const img = slot.querySelector(".artboard-photo-card img");
          if (img) img.style.removeProperty("--work-parallax-x");
        });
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
              <p className="eyebrow">01 · Selected work</p>
              <h2 className="section-heading" data-reveal-headline>
                Client <span className="display-highlight--copper">mandates</span>
              </h2>
            </div>

            <div className="work-controls-col">
              <p className="section-intro">
                Four client engagements across skincare, fintech leadership,
                apparel, and hospitality. Select any card for the full breakdown.
              </p>
              <div className="work-nav-bar">
                <span className="meta-tag">
                  0{activeStep} / 0{CASE_STUDIES.length} · Horizontal archive
                </span>
                <div className="work-nav-buttons">
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="Scroll previous work card"
                    onClick={() => handleStep(-1)}
                  >
                    <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="Scroll next work card"
                    onClick={() => handleStep(1)}
                  >
                    <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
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
              {CASE_STUDIES.map((study, idx) => {
                const tone = WORK_TONES[idx % WORK_TONES.length];
                return (
                  <div className="work-card-slot" key={study.id}>
                    <TiltSurface
                      as="article"
                      className={`work-card premium-container premium-container--${tone}`}
                      maxTilt={4.5}
                    >
                      <button
                        type="button"
                        className="work-card-trigger"
                        aria-label={`View case study for ${study.client}`}
                        onClick={() => onOpenCase(study.id)}
                      >
                        <div className="work-visual depth-z-1">
                          <WorkArtboard
                            visualMeta={study.visualMeta}
                            image={study.image}
                            imagePosition={study.imagePosition}
                          />
                        </div>
                        <div className="work-card-body depth-z-1">
                          <div>
                            <div className="work-card-meta">
                              <span className="meta-tag meta-tag--accent">
                                {study.code}
                              </span>
                              <span className="meta-tag">{study.serviceFocus}</span>
                            </div>
                            <h3 className="work-card-title">{study.client}</h3>
                            <p className="work-card-industry">{study.industry}</p>
                          </div>
                          <div className="work-card-outcome">
                            <span>{study.outcomeShort}</span>
                            <span className="work-card-cta">
                              Case study
                              <ArrowUpRight
                                size={14}
                                strokeWidth={1.5}
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                        </div>
                      </button>
                    </TiltSurface>
                  </div>
                );
              })}

              <div className="work-card-slot work-card-slot--end">
                <TiltSurface
                  as="aside"
                  className="work-end-card surface-stone"
                  maxTilt={4.5}
                >
                  <div className="depth-z-1">
                    <span className="meta-tag meta-tag--accent">
                      Next discipline
                    </span>
                    <h3 className="work-end-title">
                      See how these mandates are structured
                    </h3>
                    <p className="work-end-copy">
                      Review monthly deliverables across our four core growth
                      retainers or reserve a strategy call.
                    </p>
                  </div>
                  <div className="depth-z-2">
                    <a
                      href="#services"
                      className="btn btn--primary btn--sm"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate("services");
                      }}
                    >
                      <span>Explore retainers</span>
                      <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  </div>
                </TiltSurface>
              </div>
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
