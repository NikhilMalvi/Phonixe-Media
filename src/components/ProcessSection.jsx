import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROCESS_STEPS, TESTIMONIALS } from "../data/agencyData";
import { TiltSurface } from "./TiltSurface";

const STEP_TONES = ["gold", "emerald", "sapphire", "copper"];

export function ProcessSection() {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const activeTestimonial = TESTIMONIALS[testimonialIndex];

  const handlePrev = () => {
    setTestimonialIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="process-band" className="section-block process-section">
      <div className="container">
        <div className="section-head-split">
          <div>
            <p className="eyebrow">Operating cadence</p>
            <h2 className="section-heading" data-reveal-headline>
              From audit to{" "}
              <span className="display-highlight">disciplined scale</span>
            </h2>
          </div>
          <p className="section-intro" data-reveal>
            Four focused stages designed to remove creative guesswork and
            compound acquisition efficiency.
          </p>
        </div>

        <div className="process-stage-wrap">
          <div className="process-conduit-track" aria-hidden="true">
            <div className="process-conduit-fill" id="process-conduit-fill" />
          </div>

          <ol className="process-row-grid" data-reveal data-reveal-stagger>
            {PROCESS_STEPS.map((item, idx) => {
              const tone = STEP_TONES[idx % STEP_TONES.length];
              return (
                <TiltSurface
                  as="li"
                  key={item.step}
                  className={`process-step-card premium-container premium-container--${tone}`}
                  maxTilt={5.2}
                >
                  <div className="process-step-header depth-z-1">
                    <span className={`meta-tag meta-tag--${tone}`}>
                      {item.step}
                    </span>
                    <span
                      className={`process-step-orb process-step-orb--${tone}`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="process-title depth-z-2">{item.title}</h3>
                  <p className="process-detail depth-z-1">{item.detail}</p>
                </TiltSurface>
              );
            })}
          </ol>
        </div>

        <div className="testimonials-deck-wrap" data-reveal>
          <span
            className="testimonials-stack-layer testimonials-stack-layer--back"
            aria-hidden="true"
          />
          <span
            className="testimonials-stack-layer testimonials-stack-layer--mid"
            aria-hidden="true"
          />

          <div className="testimonials-bezel">
            <TiltSurface
              as="div"
              className="testimonials-frame surface-stone"
              maxTilt={3}
              hoverScale={1.008}
            >
              <div className="testimonials-top depth-z-1">
                <p className="eyebrow">Client perspective</p>
                <div className="testimonial-controls">
                  <span className="meta-tag">
                    0{testimonialIndex + 1} / 0{TESTIMONIALS.length}
                  </span>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="Previous client testimonial"
                    onClick={handlePrev}
                  >
                    <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="Next client testimonial"
                    onClick={handleNext}
                  >
                    <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <blockquote
                key={activeTestimonial.author}
                className="testimonial-stage testimonial-stage--enter depth-z-2"
                aria-live="polite"
              >
                <p className="testimonial-quote">“{activeTestimonial.quote}”</p>
                <footer className="testimonial-meta">
                  <div>
                    <cite className="testimonial-author">
                      {activeTestimonial.author}
                    </cite>
                    <p className="testimonial-role">{activeTestimonial.role}</p>
                  </div>
                  <span className="meta-tag">{activeTestimonial.scope}</span>
                </footer>
              </blockquote>
            </TiltSurface>
          </div>
        </div>
      </div>
    </section>
  );
}
