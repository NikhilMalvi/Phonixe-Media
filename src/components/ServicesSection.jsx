import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "../data/agencyData";
import { ServicePreviewVisual } from "./ServicePreviewVisual";

export function ServicesSection({
  theme = "dark",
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
    <section id="services" className="section-block services-section">
      <div className="container">
        <div className="section-head-split">
          <div>
            <p className="eyebrow">02 · Services</p>
            <h2 className="section-heading" data-reveal-headline>
              Retainers engineered for{" "}
              <span className="display-highlight--sapphire">outcomes</span>
            </h2>
          </div>
          <p className="section-intro" data-reveal>
            Inspect each discipline to review its live 3D system model,
            operating telemetry, and monthly deliverables.
          </p>
        </div>

        <div className="services-layout premium-container" data-reveal>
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
                  <span className="meta-tag meta-tag--accent">{svc.code}</span>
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
              <ServicePreviewVisual theme={theme} service={activeService} />

              <h3 className="service-panel-title">{activeService.name}</h3>
              <p className="service-panel-desc">{activeService.description}</p>

              <span className="meta-tag deliverables-label">
                Monthly deliverables
              </span>
              <ul className="deliverables-list" key={activeService.id}>
                {activeService.deliverables.map((item, idx) => (
                  <li key={item} className="deliverable-pod">
                    <span className="deliverable-marker">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="service-panel-footer">
              <span className="meta-tag">{activeService.idealFit}</span>
              <a
                href="#contact"
                className="btn btn--accent btn--sm"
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
