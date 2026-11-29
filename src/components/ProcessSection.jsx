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
    <section
      id="process-band"
      className="section-block section-block--bordered process-section"
    >
      <div className="container">
        <div className="section-head-split">
          <div>
            <p className="mono-eyebrow">OPERATING CADENCE</p>
            <h2 className="section-heading" data-reveal-headline>
              From audit to{" "}
              <em className="display-accent">disciplined scale</em>
            </h2>
          </div>
          <p className="section-intro" data-reveal>
            Four focused stages designed to remove creative guesswork and
            compound acquisition efficiency.
          </p>
        </div>

        <ol className="process-row-grid" data-reveal>
          {PROCESS_STEPS.map((item) => (
            <li key={item.step} className="process-step-col">
              <span className="mono-tag accent-gold-ink">{item.step}</span>
              <h3 className="process-title">{item.title}</h3>
              <p className="process-detail">{item.detail}</p>
            </li>
          ))}
        </ol>

        {/* Compact Dark Obsidian Client Perspective Stage */}
        <div
          className="testimonials-frame testimonials-frame--dark testimonials-frame--compact"
          data-reveal
        >
          <div className="testimonials-top">
            <p className="mono-eyebrow mono-eyebrow--gold">
              CLIENT PERSPECTIVE
            </p>
            <div className="testimonial-controls">
              <span className="mono-tag">
                0{testimonialIndex + 1} / 0{TESTIMONIALS.length}
              </span>
              <button
                type="button"
                className="icon-btn icon-btn--bordered icon-btn--dark-bordered"
                aria-label="Previous client testimonial"
                onClick={handlePrev}
              >
                <ArrowLeft size={16} strokeWidth={1.25} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-btn icon-btn--bordered icon-btn--dark-bordered"
                aria-label="Next client testimonial"
                onClick={handleNext}
              >
                <ArrowRight size={16} strokeWidth={1.25} aria-hidden="true" />
              </button>
            </div>
          </div>

          <blockquote className="testimonial-stage" aria-live="polite">
            <p className="testimonial-quote">“{activeTestimonial.quote}”</p>
            <footer className="testimonial-meta">
              <div>
                <cite className="testimonial-author">
                  {activeTestimonial.author}
                </cite>
                <p className="testimonial-role">{activeTestimonial.role}</p>
              </div>
              <span className="mono-tag testimonial-scope">
                {activeTestimonial.scope}
              </span>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
