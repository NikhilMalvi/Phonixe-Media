import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FAQ_ITEMS } from "../data/agencyData";

export function FaqSection({ onNavigate }) {
  const [openItems, setOpenItems] = useState(() =>
    FAQ_ITEMS.map((_, idx) => idx === 0)
  );

  useEffect(() => {
    const id = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(id);
  }, [openItems]);

  const handleItemToggle = (idx, isOpen) => {
    setOpenItems((prev) => {
      if (prev[idx] === isOpen) return prev;
      const copy = [...prev];
      copy[idx] = isOpen;
      return copy;
    });
  };

  return (
    <section
      id="faq"
      className="section-block section-block--bordered faq-section"
      aria-labelledby="faq-heading"
    >
      <div className="container">
        <div className="faq-layout">
          <div className="faq-intro-col">
            <p className="mono-eyebrow">05 / COMMON QUESTIONS</p>
            <h2 className="section-heading" id="faq-heading" data-reveal-headline>
              Questions founders ask before{" "}
              <em className="display-accent">partnering</em>
            </h2>
            <p className="section-intro faq-intro-copy" data-reveal>
              Clear terms on launch timelines, founder time, production, and
              account ownership.
            </p>

            <div className="faq-actions" data-reveal>
              <a
                href="#contact"
                className="link-arrow"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("contact");
                }}
              >
                <span>Ask a specific question</span>
                <ArrowRight size={15} strokeWidth={1.25} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="faq-accordion" data-reveal>
            {FAQ_ITEMS.map((item, idx) => (
              <details
                key={item.question}
                className="faq-item"
                open={openItems[idx]}
                onToggle={(e) => handleItemToggle(idx, e.currentTarget.open)}
              >
                <summary className="faq-summary">
                  <span className="faq-marker" aria-hidden="true" />
                  <span className="faq-question-text">{item.question}</span>
                </summary>
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
