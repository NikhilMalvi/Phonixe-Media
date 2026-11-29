import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "../data/agencyData";

export function ServicesSection({
  activeServiceId,
  onSelectService,
  onInquireService,
  onNavigate,
}) {
  const tabRefs = useRef([]);
  const activeService =
    SERVICES.find((svc) => svc.id === activeServiceId) || SERVICES[0];

  useEffect(() => {
    const id = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(id);
  }, [activeServiceId]);

  const handleTabKeyDown = (event, index) => {
    let nextIndex = -1;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % SERVICES.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + SERVICES.length) % SERVICES.length;
    }

    if (nextIndex !== -1) {
      event.preventDefault();
      onSelectService(SERVICES[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="services"
      className="section-block section-block--bordered section-dark"
    >
      <div className="container">
        <div className="section-head-split">
          <div>
            <p className="mono-eyebrow mono-eyebrow--gold">02 / SERVICES</p>
            <h2
              className="section-heading section-heading--light"
              data-reveal-headline
            >
              Retainers engineered for{" "}
              <em className="display-accent">outcomes</em>
            </h2>
          </div>
          <p className="section-intro" data-reveal>
            Inspect each discipline to review monthly deliverables, ideal client
            fit, and retainer structure.
          </p>
        </div>

        <div className="services-layout" data-reveal>
          <div
            className="services-tabs"
            role="tablist"
            aria-label="Phonixe Media Services"
          >
            {SERVICES.map((svc, idx) => {
              const isActive = svc.id === activeService.id;
              return (
                <button
                  key={svc.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`service-tab-btn${isActive ? " is-active" : ""}`}
                  onClick={() => onSelectService(svc.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  <span className="mono-tag accent-gold-ink">{svc.code}</span>
                  <span>
                    <span className="service-tab-name">{svc.name}</span>
                    <span className="service-tab-sub">{svc.tagline}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="service-detail-panel"
            role="tabpanel"
            aria-live="polite"
          >
            <div>
              <div className="service-panel-media">
                <img
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  style={{ objectPosition: activeService.imagePosition }}
                  loading="lazy"
                  width={760}
                  height={340}
                />
              </div>

              <span className="mono-tag accent-gold-bright">
                {activeService.code} / {activeService.name.toUpperCase()}
              </span>
              <h3 className="service-panel-title">{activeService.name}</h3>
              <p className="service-panel-desc">{activeService.description}</p>

              <span className="mono-tag deliverables-label">
                MONTHLY DELIVERABLES
              </span>
              <ul className="deliverables-list">
                {activeService.deliverables.slice(0, 3).map((item, idx) => (
                  <li key={item}>
                    <span className="deliverable-marker">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="service-panel-footer">
              <span className="mono-tag">{activeService.cadence}</span>
              <a
                href="#contact"
                className="btn-pill btn-pill--gold btn-pill--sm btn-magnetic"
                onClick={(e) => {
                  e.preventDefault();
                  onInquireService(activeService.name);
                  onNavigate("contact");
                }}
              >
                <span>Inquire for this service</span>
                <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
