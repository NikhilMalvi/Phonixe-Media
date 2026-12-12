import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROCESS_STEPS, TESTIMONIALS } from "../data/agencyData";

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
              From audit to disciplined scale
            </h2>
          </div>
          <p className="section-intro" data-reveal>
            Four focused stages designed to remove creative guesswork and
            compound acquisition efficiency.
          </p>
        </div>

        <div className="process-stage-wrap">
          <ol className="process-row-grid" data-reveal data-reveal-stagger>
            {PROCESS_STEPS.map((item) => (
              <li key={item.step} className="process-step-column">
                <span className="meta-tag meta-tag--accent">{item.step}</span>
                <h3 className="process-title">{item.title}</h3>
                <p className="process-detail">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="testimonials-deck-wrap" data-reveal>
          <div className="testimonials-frame surface-stone">
            <div className="testimonials-top">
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

            <figure
              key={activeTestimonial.author}
              className="testimonial-stage testimonial-stage--enter"
              aria-live="polite"
            >
              <blockquote className="testimonial-quote">
                “{activeTestimonial.quote}”
              </blockquote>
              <figcaption className="testimonial-meta">
                <div>
                  <cite className="testimonial-author">
                    {activeTestimonial.author}
                  </cite>
                  <p className="testimonial-role">{activeTestimonial.role}</p>
                </div>
                <span className="meta-tag">{activeTestimonial.scope}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
